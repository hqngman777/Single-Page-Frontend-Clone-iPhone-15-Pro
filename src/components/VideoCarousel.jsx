// import các hook cần thiết từ React
import { useEffect, useRef, useState } from "react";
import { hightlightsSlides } from "../constants";
import gsap from "gsap";
import { pauseImg, playImg, replayImg } from "../utils";
import { useGSAP } from "@gsap/react";

// Khởi tạo component VideoCarousel
const VideoCarousel = () => {

    // Tạo ref để lưu trữ DOM node của từng thẻ <video>
    const videoRef = useRef([]);

    // Tạo ref để lưu trữ DOM node của thanh tiến trình video (phần span bên trong)
    const videoSpanRef = useRef([]);

    // Tạo ref để lưu DOM node của khung tròn ngoài thanh tiến trình
    const videoDivRef = useRef([]);

    // Tạo state video để lưu trạng thái video hiện tại
    const [video, setVideo] = useState({
        isEnd: false,        // Đánh dấu video đã kết thúc hay chưa
        startPlay: false,    // Cho biết video đã bắt đầu phát chưa
        videoId: 0,          // ID (chỉ số) của video hiện tại
        isLastVideo: false,  // Cho biết đây có phải video cuối cùng không
        isPlaying: false     // Trạng thái đang phát hay tạm dừng
    });

    // Tạo state để lưu các video đã load metadata (dữ liệu)
    const [loadedData, setLoadedData] = useState([]);

    // Destructuring state video để dễ dùng
    const { isEnd, startPlay, videoId, isLastVideo, isPlaying } = video;

    // Dùng hook useGSAP để chạy animation mỗi khi videoId hoặc isEnd thay đổi
    useGSAP(() => {

        // Hiệu ứng trượt giữa các video (slider)
        gsap.to("#slider", {
            transform: `translateX(${-100 * videoId}%)`, // dịch slider sang trái theo videoId (ví dụ videoId = 1 => translateX(-100%))
            duration: 2,                                 // Thời gian animation 2 giây
            ease: 'power2.inOut'                         // Độ mượt khi di chuyển
        })

        // Kích hoạt khi video được scroll tới vùng hiển thị
        gsap.to("#video", {
            scrollTrigger: {
                trigger: "#video",                        // phần tử để kích hoạt scroll
                toggleActions: "restart none none none"   // quy tắc khi cuộn tới (video đầu tiên sẽ chạy mấy video sau chưa chạy)
            },
            onComplete: () => {                           // khi hiệu ứng hoàn tất
                setVideo((prev) => ({
                    ...prev,
                    startPlay: true,                      // bắt đầu phát video
                    isPlaying: true,                      // chuyển sang trạng thái đang phát
                }))
            }
        })
    }, [isEnd, videoId]); // Dependency array cho useGSAP: hàm sẽ chạy lại khi isEnd hoặc videoId thay đổi.

    // Khi video được load hoặc thay đổi trạng thái (cho video, mấy cái dot span, nút hoạt động cho đồng bộ là khi video chạy thì nút dot cx đang chạy và nút phỉa đang bật, tắt thì mọi thứ phải tạm dừng)
    useEffect(() => {
        // Kiểm tra nếu đã có hơn 3 metadata entries trong loadedData. (Ý đồ: chờ ít nhất 4 video load xong trước khi điều khiển)
        if (loadedData.length > 3) {
            if (!isPlaying) {
                // Nếu không phát thì tạm dừng video hiện tại
                videoRef.current[videoId].pause();
            } else {
                // Nếu startPlay = true thì phát video hiện tại
                startPlay && videoRef.current[videoId].play();
            }
        }
    }, [startPlay, videoId, isPlaying, loadedData]); // Effect phụ thuộc startPlay, videoId, isPlaying, loadedData. Mỗi khi một trong các giá trị này thay đổi, effect chạy lại.

    /*
            - Đây là hàm xử lý sự kiện onLoadedMetadata của thẻ <video>. (onLoadedMetadata = “Đèn xanh báo video đã sẵn sàng để xử lý.”)
            - Khi một video load xong metadata (tức là thông tin như: độ dài, kích thước, định dạng, v.v.),
        thì sự kiện loadedmetadata sẽ tự động được kích hoạt.
            - Khi đó, React sẽ gọi hàm này (handleLoadedMetadata) và truyền vào e (event object) và i (chỉ số video hiện tại).
            - prev là giá trị trước đó của loadedData (một mảng).
                [...prev, e] nghĩa là sao chép toàn bộ phần tử cũ trong mảng prev, rồi thêm sự kiện mới e vào cuối mảng.
                Tức là: Mỗi lần có một video load xong metadata → ta thêm sự kiện e tương ứng vào mảng loadedData. 
    */
    // Hàm xử lý khi video load metadata xong
    // push event e vào loadedData (lưu toàn bộ event).
    
    const handleLoadedMetadata = (i, e) => setLoadedData((prev) => [...prev, e]); 

    // useEffect theo dõi tiến trình video
    useEffect(() => {
        let currentProgress = 0; // phần trăm tiến trình hiện tại
        let span = videoSpanRef.current; // tham chiếu đến thanh tiến trình

        if (span[videoId]) {
            // Tạo animation cập nhật thanh tiến trình
            let anim = gsap.to(span[videoId], {
                onUpdate: () => {
                    const progress = Math.ceil(anim.progress() * 100); // tính phần trăm tiến độ
                    if (progress != currentProgress) {
                        currentProgress = progress;

                        // Thay đổi kích thước thanh tiến trình tùy theo kích cỡ màn hình
                        gsap.to(videoDivRef.current[videoId], {
                            width: window.innerWidth < 760
                                ? '10vw'
                                : window.innerWidth < 1200
                                    ? '10vw'
                                    : '4vw'
                        })

                        // Cập nhật chiều rộng và màu của thanh tiến trình (span)
                        gsap.to(span[videoId], {
                            width: `${currentProgress}%`,
                            backgroundColor: 'white'
                        })
                    }
                },
                onComplete: () => {
                    // Khi video chạy xong và đang phát thì đổi màu lại
                    if (isPlaying) {
                        gsap.to(videoDivRef.current[videoId], {
                            width: '12px'
                        })
                        gsap.to(span[videoId], {
                            backgroundColor: '#afafaf'
                        })
                    }
                }
            })

            // Nếu là video đầu tiên thì restart animation
            if (videoId === 0) {
                anim.restart();
            }

            // Cập nhật tiến độ của animation theo thời gian thực của video
            const animUpdate = () => {
                anim.progress(
                    videoRef.current[videoId].currentTime /
                    hightlightsSlides[videoId].videoDuration
                )
            }

            // Nếu đang phát thì thêm vào ticker của gsap (chạy theo mỗi frame)
            if (isPlaying) {
                gsap.ticker.add(animUpdate)
            } else {
                // Nếu tạm dừng thì gỡ khỏi ticker
                gsap.ticker.remove(animUpdate)
            }
        }
    }, [videoId, startPlay]);

    // Hàm xử lý các loại sự kiện video
    const handleProcess = (type, i) => {
        switch (type) {
            case 'video-end':
                // Khi video chưa phải cuối, chuyển sang video kế tiếp
                setVideo((prev) => ({ ...prev, isEnd: true, videoId: i + 1 }))
                break;
            case 'video-last':
                // Nếu là video cuối
                setVideo((prev) => ({ ...prev, isLastVideo: true }))
                break;
            case 'video-reset':
                // Reset về video đầu tiên
                setVideo((prev) => ({ ...prev, isLastVideo: false, videoId: 0 }))
                break;
            case 'play':
                // Chuyển trạng thái phát/tạm dừng
                setVideo((prev) => ({ ...prev, isPlaying: !prev.isPlaying }))
                break;
            case 'pause':
                // Cũng chuyển trạng thái phát/tạm dừng
                setVideo((prev) => ({ ...prev, isPlaying: !prev.isPlaying }))
                break;
            default:
                return video;
        }
    };

    // JSX trả về để render giao diện
    return (
        <>
            <div className="flex items-center">
                {hightlightsSlides.map((list, i) => (
                    <div key={list.id} id="slider" className="sm:pr-20 pr-10">
                        <div className="video-carousel_container">
                            <div className="w-full h-full flex-center rounded-3xl overflow-hidden bg-black">
                                <video
                                    id="video"
                                    muted
                                    playsInline={true}
                                    preload="auto"
                                    className={`${list.id === 2 && 'translate-x-44'} pointer-events-none`}
                                    ref={(el) => (videoRef.current[i] = el)} // Gán DOM node <video> vào ref
                                    onEnded={() => {
                                        i !== 3
                                            ? handleProcess('video-end', i)
                                            : handleProcess('video-last')
                                    }}
                                    onPlay={() => {
                                        setVideo((prevVideo) => ({
                                            ...prevVideo, isPlaying: true
                                        }))
                                    }}
                                    onLoadedMetadata={(e) => handleLoadedMetadata(i, e)}
                                >
                                    <source src={list.video} type="video/mp4" />
                                </video>
                            </div>

                            {/* Hiển thị text mô tả trên video */}
                            <div className="absolute top-12 left-[5%] z-10">
                                {list.textLists.map((text) => (
                                    <p key={text} className="md:text-2xl text-xl font-medium">
                                        {text}
                                    </p>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Thanh tiến trình và nút điều khiển */}
            <div className="relative flex-center mt-10">
                <div className="flex-center py-5 px-7 bg-gray-300 backdrop-blur rounded-full">
                    {videoRef.current.map((_, i) => (
                        <span
                            key={i}
                            ref={(el) => (videoDivRef.current[i] = el)}
                            className="mx-2 w-3 h-3 bg-gray-200 rounded-full relative cursor-pointer"
                        >
                            <span
                                className="absolute h-full w-full rounded-full"
                                ref={(el) => (videoSpanRef.current[i] = el)}
                            />
                        </span>
                    ))}
                </div>

                {/* Nút điều khiển play / pause / replay */}
                <button className="control-btn">
                    <img
                        src={isLastVideo ? replayImg : !isPlaying ? playImg : pauseImg}
                        alt={isLastVideo ? 'replay' : !isPlaying ? 'play' : 'pause'}
                        onClick={
                            isLastVideo
                                ? () => handleProcess('video-reset')
                                : !isPlaying
                                    ? () => handleProcess('play')
                                    : () => handleProcess('pause')
                        }
                    />
                </button>
            </div>
        </>
    )
}

export default VideoCarousel
