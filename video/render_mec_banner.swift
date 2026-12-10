import Foundation
import AppKit
import AVFoundation
import CoreGraphics
import CoreText
import Metal

// MARK: - Configuration

struct Config {
    static let width = 1920
    static let height = 1080
    static let fps: Int32 = 30
    static let durationSec = 15.0
    static let totalFrames = Int(durationSec * Double(fps)) // 450 frames
    static let slidesDir = "/Users/ilayabharathi/.gemini/antigravity/brain/23ca8999-5316-4fed-a1f7-f2c250ac0fea/scratch/mec_slides"
    static let candDir = "/Users/ilayabharathi/.gemini/antigravity/brain/23ca8999-5316-4fed-a1f7-f2c250ac0fea/scratch/mec_candidates"
    static let outDir = "/Users/ilayabharathi/meclander/video"
}

struct FrameUniforms {
    var timeSec: Float
    var scaleA: Float
    var scaleB: Float
    var transP: Float
    var width: UInt32
    var height: UInt32
    var showBrand: UInt32
    var pad: UInt32 = 0
}

// MARK: - Metal Shader Source

let metalSource = """
#include <metal_stdlib>
using namespace metal;

struct FrameUniforms {
    float timeSec;
    float scaleA;
    float scaleB;
    float transP;
    uint width;
    uint height;
    uint showBrand;
    uint pad;
};

static inline float cellHash(float2 c) {
    return fract(sin(dot(c, float2(127.1, 311.7))) * 43758.5453);
}

static inline float2 zoomUV(float2 uv, float scale, float2 center) {
    return (uv - center) / scale + center;
}

static inline float3 sampleScene(
    texture2d<float, access::sample> texA,
    texture2d<float, access::sample> texB,
    sampler smp,
    float2 uv,
    constant FrameUniforms& u
) {
    float2 uvA = clamp(zoomUV(uv, u.scaleA, float2(0.72, 0.45)), 0.001, 0.999);
    if (u.transP <= 0.0001) {
        return texA.sample(smp, uvA).rgb;
    }

    float2 uvB = clamp(zoomUV(uv, u.scaleB, float2(0.72, 0.45)), 0.001, 0.999);
    float2 grid = float2(16.0, 9.0);
    float2 cell = floor(uv * grid);
    float2 local = fract(uv * grid);
    float h = cellHash(cell);

    // Eased progress
    float p = u.transP * u.transP * (3.0 - 2.0 * u.transP);
    float order = (cell.x / 16.0) * 0.25 + (1.0 - cell.y / 9.0) * 0.20 + h * 0.55;
    float cellP = clamp((p - order * 0.52) / 0.48, 0.0, 1.0);
    float mixT = cellP * cellP * (3.0 - 2.0 * cellP);
    float env = sin(cellP * 3.14159265);
    float globalEnv = sin(p * 3.14159265);

    // Subtle mosaic block blur/jitter mid-transition
    float2 blockUv = (cell + 0.5) / grid;
    float2 sampleUvA = mix(uvA, blockUv, 0.34 * env);
    float2 sampleUvB = mix(uvB, blockUv, 0.34 * env);
    float shift = 0.007 * env * (h - 0.5);

    float3 colA = texA.sample(smp, clamp(sampleUvA + float2(shift, 0.0), 0.001, 0.999)).rgb;
    float3 colB = texB.sample(smp, clamp(sampleUvB - float2(shift, 0.0), 0.001, 0.999)).rgb;
    float3 mixed = mix(colA, colB, mixT);

    // Crisp translucent white square grid borders during transition
    float bx = min(local.x, 1.0 - local.x);
    float by = min(local.y, 1.0 - local.y);
    float lineMask = 1.0 - smoothstep(0.0, 0.022, min(bx, by));
    mixed = mix(mixed, float3(1.0), lineMask * 0.30 * globalEnv);

    // Soft pastel lilac-pink flash tiles on staggered grid slots
    if (h > 0.78) {
        float3 pinkCol = float3(0.969, 0.761, 0.988);
        mixed = mix(mixed, pinkCol, env * 0.35);
    }

    return mixed;
}

static inline bool insideBox(float2 uv, float2 c, float2 halfSz, thread float& border) {
    float2 d = abs(uv - c) - halfSz;
    float dist = max(d.x, d.y);
    border = (dist <= 0.0 && dist > -0.0018) ? 1.0 : 0.0;
    return dist <= 0.0;
}

kernel void renderPixelBanner(
    texture2d<float, access::sample> texA [[texture(0)]],
    texture2d<float, access::sample> texB [[texture(1)]],
    texture2d<float, access::sample> texBrand [[texture(2)]],
    texture2d<float, access::write> outTex [[texture(3)]],
    constant FrameUniforms& u [[buffer(0)]],
    uint2 gid [[thread_position_in_grid]]
) {
    if (gid.x >= u.width || gid.y >= u.height) return;

    constexpr sampler smp(coord::normalized, address::clamp_to_edge, filter::linear);
    float2 res = float2(float(u.width), float(u.height));
    float2 uv = (float2(gid) + 0.5) / res;

    float3 rgb = sampleScene(texA, texB, smp, uv, u);

    // Periodic oscillation over full 15s loop so frame 0 matches frame 450
    float ang = 6.2831853 * (u.timeSec / 15.0);
    float dx = 0.011 * sin(ang);
    float dy = 0.012 * cos(ang);

    // 3 Frosted-glass blur squares positioned safely below face lines (y >= 0.50)
    float brd1 = 0.0, brd2 = 0.0, brd3 = 0.0;
    bool hit1 = insideBox(uv, float2(0.45 + dx, 0.58 + dy), float2(0.043, 0.076), brd1);
    bool hit2 = insideBox(uv, float2(0.27 - dy * 0.8, 0.70 + dx * 0.8), float2(0.036, 0.064), brd2);
    bool hit3 = insideBox(uv, float2(0.56 + dy * 0.6, 0.78 - dx * 0.6), float2(0.040, 0.071), brd3);

    if (hit1 || hit2 || hit3) {
        float2 stepUv = float2(7.0) / res;
        float3 acc = float3(0.0);
        float wsum = 0.0;
        for (int ix = -3; ix <= 3; ix++) {
            for (int iy = -3; iy <= 3; iy++) {
                float fx = float(ix), fy = float(iy);
                float w = exp(-(fx * fx + fy * fy) / 7.5);
                float2 suv = clamp(uv + float2(fx, fy) * stepUv, 0.001, 0.999);
                acc += sampleScene(texA, texB, smp, suv, u) * w;
                wsum += w;
            }
        }
        float3 bl = acc / wsum;
        if (hit1) {
            float3 glass = mix(bl, float3(0.92, 0.94, 0.98), 0.16);
            rgb = mix(glass, float3(1.0), brd1 * 0.35);
        } else if (hit2) {
            float3 glass = mix(bl, float3(0.84, 0.88, 0.94), 0.14);
            rgb = mix(glass, float3(1.0), brd2 * 0.32);
        } else {
            float3 darkGlass = bl * 0.62 + float3(0.05, 0.06, 0.09);
            rgb = mix(darkGlass, float3(1.0), brd3 * 0.28);
        }
    }

    // Half-grid 32x18 (60x60px exact squares at 1920x1080)
    float halfS = res.y / 18.0; // 60.0px
    int2 hCell = int2(floor((float2(gid) + 0.5) / halfS));
    int hx = hCell.x;
    int hy = hCell.y;

    // Stepped top-left white staircase cutout matching pixel_top_banner_3.webm
    bool whiteStair =
        (hy == 0 && hx <= 16) ||
        (hy == 1 && hx <= 15) ||
        (hy == 2 && hx <= 12) ||
        (hy == 3 && hx <= 11) ||
        (hy == 4 && hx <= 9)  ||
        (hy == 5 && hx <= 8)  ||
        (hy == 6 && hx <= 6)  ||
        (hy == 7 && hx <= 5)  ||
        (hy == 8 && hx <= 3)  ||
        (hy == 9 && hx <= 2)  ||
        (hy == 10 && hx <= 1);

    // Stepped bottom black staircase cutout + isolated corner blocks
    bool blackStair =
        (hy >= 16) ||
        (hy >= 14 && (hx <= 9 || hx >= 24)) ||
        (hy >= 12 && (hx <= 1 || hx >= 28)) ||
        (hy == 13 && (hx == 5 || hx == 6 || hx == 25));

    // Signature lilac-pink accent squares (#F7C2FC) along staircase corners
    int phase = int(floor(fmod(u.timeSec, 15.0) / 3.75)) % 4;
    bool pinkTile =
        (hx == 16 && hy == 1) ||
        (hx == 10 && hy == 5) ||
        (hx == 4 && hy == 9)  ||
        (hx == 23 && hy == 14) ||
        (phase == 1 && hx == 28 && hy == 6) ||
        (phase == 2 && hx == 7 && hy == 11) ||
        (phase == 3 && hx == 13 && hy == 2);

    if (whiteStair) rgb = float3(1.0);
    if (blackStair) rgb = float3(0.0);
    if (pinkTile) rgb = float3(0.969, 0.761, 0.988);

    // Optional clean branding in the white top-left pixel staircase pocket
    if (u.showBrand == 1) {
        float4 br = texBrand.sample(smp, uv);
        rgb = rgb * (1.0 - br.a) + br.rgb;
    }

    outTex.write(float4(clamp(rgb, 0.0, 1.0), 1.0), gid);
}
"""

// MARK: - Texture Helpers

func loadTexture(device: MTLDevice, path: String) -> MTLTexture {
    let img = NSImage(contentsOfFile: path)!
    var rect = CGRect(x: 0, y: 0, width: Config.width, height: Config.height)
    let cg = img.cgImage(forProposedRect: &rect, context: nil, hints: nil)!

    let desc = MTLTextureDescriptor.texture2DDescriptor(
        pixelFormat: .bgra8Unorm,
        width: Config.width,
        height: Config.height,
        mipmapped: false
    )
    desc.usage = [.shaderRead]
    let tex = device.makeTexture(descriptor: desc)!

    let bytesPerRow = Config.width * 4
    var raw = [UInt8](repeating: 0, count: bytesPerRow * Config.height)
    let cs = CGColorSpaceCreateDeviceRGB()
    let ctx = CGContext(
        data: &raw,
        width: Config.width,
        height: Config.height,
        bitsPerComponent: 8,
        bytesPerRow: bytesPerRow,
        space: cs,
        bitmapInfo: CGBitmapInfo.byteOrder32Little.rawValue | CGImageAlphaInfo.premultipliedFirst.rawValue
    )!
    ctx.draw(cg, in: CGRect(x: 0, y: 0, width: Config.width, height: Config.height))

    tex.replace(
        region: MTLRegionMake2D(0, 0, Config.width, Config.height),
        mipmapLevel: 0,
        withBytes: raw,
        bytesPerRow: bytesPerRow
    )
    return tex
}

func makeBrandOverlayTexture(device: MTLDevice) -> MTLTexture {
    let w = Config.width, h = Config.height
    let bytesPerRow = w * 4
    var raw = [UInt8](repeating: 0, count: bytesPerRow * h)
    let cs = CGColorSpaceCreateDeviceRGB()
    let ctx = CGContext(
        data: &raw,
        width: w,
        height: h,
        bitsPerComponent: 8,
        bytesPerRow: bytesPerRow,
        space: cs,
        bitmapInfo: CGBitmapInfo.byteOrder32Little.rawValue | CGImageAlphaInfo.premultipliedFirst.rawValue
    )!

    // Transparent canvas; draw clean official MEC shield logo + website pill inside white top-left area
    let logoImg = NSImage(contentsOfFile: Config.candDir + "/adm_big_logo.png")!
    var lrect = CGRect(x: 0, y: 0, width: 1923, height: 506)
    let logoCG = logoImg.cgImage(forProposedRect: &lrect, context: nil, hints: nil)!

    // CGContext coordinates have origin at bottom-left, so y = h - topPx
    // Top-left white pocket covers x: 0..900 (row 0..1), x: 0..600 (row 2)
    // Place logo cleanly at left: 48, top: 44, size: 420 x 110
    let logoX: CGFloat = 48
    let logoW: CGFloat = 420
    let logoH: CGFloat = logoW * (506.0 / 1923.0)
    let logoY = CGFloat(h) - 44.0 - logoH
    ctx.draw(logoCG, in: CGRect(x: logoX, y: logoY, width: logoW, height: logoH))

    // Clean navy website badge pill underneath: "madrascollege.ac.in"
    let pillW: CGFloat = 294
    let pillH: CGFloat = 40
    let pillX: CGFloat = 48
    let pillY = logoY - 18.0 - pillH
    let pillPath = CGPath(
        roundedRect: CGRect(x: pillX, y: pillY, width: pillW, height: pillH),
        cornerWidth: 8,
        cornerHeight: 8,
        transform: nil
    )
    ctx.setFillColor(red: 0.102, green: 0.137, blue: 0.420, alpha: 1.0) // #1A236B MEC Navy
    ctx.addPath(pillPath)
    ctx.fillPath()

    // Small lilac-pink pixel dot accent inside pill matching banner palette
    ctx.setFillColor(red: 0.969, green: 0.761, blue: 0.988, alpha: 1.0)
    ctx.fill(CGRect(x: pillX + 14, y: pillY + 13, width: 14, height: 14))

    // Draw "madrascollege.ac.in" in crisp white sans-serif
    let font = CTFontCreateWithName("HelveticaNeue-Bold" as CFString, 20.0, nil)
    let attrs: [NSAttributedString.Key: Any] = [
        .font: font,
        .foregroundColor: NSColor.white,
        .kern: 0.4
    ]
    let attrStr = NSAttributedString(string: "madrascollege.ac.in", attributes: attrs)
    let line = CTLineCreateWithAttributedString(attrStr)
    ctx.textMatrix = .identity
    ctx.textPosition = CGPoint(x: pillX + 38, y: pillY + 12)
    CTLineDraw(line, ctx)

    let desc = MTLTextureDescriptor.texture2DDescriptor(
        pixelFormat: .bgra8Unorm,
        width: w,
        height: h,
        mipmapped: false
    )
    desc.usage = [.shaderRead]
    let tex = device.makeTexture(descriptor: desc)!
    tex.replace(
        region: MTLRegionMake2D(0, 0, w, h),
        mipmapLevel: 0,
        withBytes: raw,
        bytesPerRow: bytesPerRow
    )
    return tex
}

// MARK: - Slide Schedule Helper

struct SlideState {
    var indexA: Int
    var indexB: Int
    var scaleA: Float
    var scaleB: Float
    var transP: Float
}

func slideStateAt(time t: Double) -> SlideState {
    // 4 slides looping cleanly back to Slide 0 at 15.0s:
    // Segment durations: S0 [0..2.7], S1 [2.7..5.9], S2 [5.9..9.1], S3 [9.1..12.3], S0 [12.3..15.0]
    let cuts = [2.7, 5.9, 9.1, 12.3]
    let halfT = 0.45 // 0.90s mosaic transition centered on each cut

    for (i, c) in cuts.enumerated() {
        if t >= c - halfT && t < c + halfT {
            let p = Float((t - (c - halfT)) / (2.0 * halfT))
            let aIdx = i % 4
            let bIdx = (i + 1) % 4
            let aScale: Float = (i == 0) ? 1.038 : 1.040
            let bScale: Float = 1.002
            return SlideState(indexA: aIdx, indexB: bIdx, scaleA: aScale, scaleB: bScale, transP: p)
        }
    }

    if t < 2.7 {
        let localP = Float(t / 2.7)
        return SlideState(indexA: 0, indexB: 0, scaleA: 1.018 + 0.024 * localP, scaleB: 1.0, transP: 0)
    } else if t < 5.9 {
        let localP = Float((t - 2.7) / 3.2)
        return SlideState(indexA: 1, indexB: 1, scaleA: 1.00 + 0.042 * localP, scaleB: 1.0, transP: 0)
    } else if t < 9.1 {
        let localP = Float((t - 5.9) / 3.2)
        return SlideState(indexA: 2, indexB: 2, scaleA: 1.00 + 0.042 * localP, scaleB: 1.0, transP: 0)
    } else if t < 12.3 {
        let localP = Float((t - 9.1) / 3.2)
        return SlideState(indexA: 3, indexB: 3, scaleA: 1.00 + 0.042 * localP, scaleB: 1.0, transP: 0)
    } else {
        let localP = Float((t - 12.3) / 2.7)
        return SlideState(indexA: 0, indexB: 0, scaleA: 1.00 + 0.018 * localP, scaleB: 1.0, transP: 0)
    }
}

// MARK: - Render Function

func renderVideo(
    device: MTLDevice,
    queue: MTLCommandQueue,
    pipeline: MTLComputePipelineState,
    slides: [MTLTexture],
    brandTex: MTLTexture,
    showBrand: Bool,
    outPath: String
) throws {
    if FileManager.default.fileExists(atPath: outPath) {
        try FileManager.default.removeItem(atPath: outPath)
    }

    let writer = try AVAssetWriter(outputURL: URL(fileURLWithPath: outPath), fileType: .mp4)
    let videoSettings: [String: Any] = [
        AVVideoCodecKey: AVVideoCodecType.h264,
        AVVideoWidthKey: Config.width,
        AVVideoHeightKey: Config.height,
        AVVideoCompressionPropertiesKey: [
            AVVideoAverageBitRateKey: 18_000_000,
            AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel,
            AVVideoMaxKeyFrameIntervalKey: 30,
        ],
    ]
    let input = AVAssetWriterInput(mediaType: .video, outputSettings: videoSettings)
    input.expectsMediaDataInRealTime = false

    let adaptor = AVAssetWriterInputPixelBufferAdaptor(
        assetWriterInput: input,
        sourcePixelBufferAttributes: [
            kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA,
            kCVPixelBufferWidthKey as String: Config.width,
            kCVPixelBufferHeightKey as String: Config.height,
            kCVPixelBufferMetalCompatibilityKey as String: true,
        ]
    )
    writer.add(input)
    writer.startWriting()
    writer.startSession(atSourceTime: .zero)

    let outDesc = MTLTextureDescriptor.texture2DDescriptor(
        pixelFormat: .bgra8Unorm,
        width: Config.width,
        height: Config.height,
        mipmapped: false
    )
    outDesc.usage = [.shaderWrite]
    let outTex = device.makeTexture(descriptor: outDesc)!

    let tgW = 16, tgH = 16
    let threadgroups = MTLSize(
        width: (Config.width + tgW - 1) / tgW,
        height: (Config.height + tgH - 1) / tgH,
        depth: 1
    )
    let threadsPerGroup = MTLSize(width: tgW, height: tgH, depth: 1)

    for frameIdx in 0..<Config.totalFrames {
        while !input.isReadyForMoreMediaData {
            usleep(1000)
        }

        var pbOpt: CVPixelBuffer?
        CVPixelBufferPoolCreatePixelBuffer(nil, adaptor.pixelBufferPool!, &pbOpt)
        guard let pb = pbOpt else {
            throw NSError(domain: "Render", code: 1)
        }

        let t = Double(frameIdx) / Double(Config.fps)
        let st = slideStateAt(time: t)
        var uniforms = FrameUniforms(
            timeSec: Float(t),
            scaleA: st.scaleA,
            scaleB: st.scaleB,
            transP: st.transP,
            width: UInt32(Config.width),
            height: UInt32(Config.height),
            showBrand: showBrand ? 1 : 0
        )

        let cmd = queue.makeCommandBuffer()!
        let enc = cmd.makeComputeCommandEncoder()!
        enc.setComputePipelineState(pipeline)
        enc.setTexture(slides[st.indexA], index: 0)
        enc.setTexture(slides[st.indexB], index: 1)
        enc.setTexture(brandTex, index: 2)
        enc.setTexture(outTex, index: 3)
        enc.setBytes(&uniforms, length: MemoryLayout<FrameUniforms>.stride, index: 0)
        enc.dispatchThreadgroups(threadgroups, threadsPerThreadgroup: threadsPerGroup)
        enc.endEncoding()
        cmd.commit()
        cmd.waitUntilCompleted()

        CVPixelBufferLockBaseAddress(pb, [])
        let dst = CVPixelBufferGetBaseAddress(pb)!
        let bpr = CVPixelBufferGetBytesPerRow(pb)
        outTex.getBytes(
            dst,
            bytesPerRow: bpr,
            from: MTLRegionMake2D(0, 0, Config.width, Config.height),
            mipmapLevel: 0
        )
        CVPixelBufferUnlockBaseAddress(pb, [])

        let pts = CMTime(value: CMTimeValue(frameIdx), timescale: Config.fps)
        adaptor.append(pb, withPresentationTime: pts)
    }

    input.markAsFinished()
    let sem = DispatchSemaphore(value: 0)
    writer.finishWriting { sem.signal() }
    sem.wait()
    if writer.status != .completed {
        throw writer.error ?? NSError(domain: "Render", code: 2)
    }
    print("Rendered:", outPath)
}

// MARK: - Main

guard let device = MTLCreateSystemDefaultDevice(),
      let queue = device.makeCommandQueue() else {
    fatalError("Metal device unavailable")
}

let lib = try device.makeLibrary(source: metalSource, options: nil)
let fn = lib.makeFunction(name: "renderPixelBanner")!
let pipeline = try device.makeComputePipelineState(function: fn)

let slideFiles = [
    Config.slidesDir + "/slide1_mec_hero.png",
    Config.slidesDir + "/slide2_mec_lab.png",
    Config.slidesDir + "/slide3_mec_ai.png",
    Config.slidesDir + "/slide4_mec_team.png",
]
let slides = slideFiles.map { loadTexture(device: device, path: $0) }
let brandTex = makeBrandOverlayTexture(device: device)

try renderVideo(
    device: device,
    queue: queue,
    pipeline: pipeline,
    slides: slides,
    brandTex: brandTex,
    showBrand: false,
    outPath: Config.outDir + "/MEC_Pixel_Top_Banner_16x9_Clean_v01.mp4"
)

try renderVideo(
    device: device,
    queue: queue,
    pipeline: pipeline,
    slides: slides,
    brandTex: brandTex,
    showBrand: true,
    outPath: Config.outDir + "/MEC_Pixel_Top_Banner_16x9_Branded_v01.mp4"
)
