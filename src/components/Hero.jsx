import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { heroVideo, smallHeroVideo } from "../utils"
import { useState } from "react";
import { useEffect } from "react";

const Hero = () => {
  const [videoSrc, setVideoSrc] = useState(window.innerWidth < 760 ? smallHeroVideo : heroVideo);

//  handleVideoSrcSet: kiểm tra kích thước màn hình mỗi khi thay đổi (resize)
//  → nếu width < 760: dùng video mobile (smallHeroVideo)
//  → ngược lại: dùng video desktop (heroVideo)
//  "resize" là sự kiện xảy ra khi người dùng thay đổi kích thước cửa sổ trình duyệt (kéo to/thu nhỏ)
//  useEffect: 
//    - Khi component mount: gắn sự kiện "resize" để gọi handleVideoSrcSet mỗi lần thay đổi kích thước
//    - Khi component unmount: gỡ sự kiện để tránh rò rỉ bộ nhớ
//  []: chỉ chạy 1 lần sau khi render đầu tiên
  const handleVideoSrcSet = () => {
    if (window.innerWidth < 760) {
      setVideoSrc(smallHeroVideo);
    } else {
      setVideoSrc(heroVideo)
    }
  }

  useEffect(() => {
    window.addEventListener("resize", handleVideoSrcSet);
    return () => {
      window.addEventListener("resize", handleVideoSrcSet);
    }
  }, []);

  useGSAP(() => {
    gsap.to("#hero", { opacity: 1, delay: 2 })
    gsap.to("#cta", { opacity: 1, y: -50, delay: 2 })
  }, []);

  return (
    <section className="w-full nav-height bg-black relative">
      <div className="h-5/6 w-full flex-center flex-col">
        <p id="hero" className="hero-title">Iphone 15 pro</p>
        <div className="md:w-10/12 w-9/12">
          <video className="pointer-events-none" autoPlay muted playsInline={true} key={videoSrc}>
          {/* 
            autoPlay: Tự động phát video khi tải xong (cần muted để hoạt động trên Chrome/iOS) 
            muted: Tắt tiếng video để autoPlay không bị chặn (thường đi chung với autoPlay)
            playsInline={true}: Cho phép phát video trực tiếp trong trang (iOS không bật fullscreen) 
            key={videoSrc}: Khi videoSrc thay đổi, React render lại <video> mới (đảm bảo phát lại đúng video) 
          */}

            <source src={videoSrc} type="video/mp4" />
          </video>
        </div>
      </div>

      <div id="cta" className="flex flex-col items-center opacity-0 translate-y-20">
        <a href="#highlights" className="btn">Buy</a>
        <p className="font-normal text-xl">From $199/month or $999</p>
      </div>
    </section>
  )
}

export default Hero
