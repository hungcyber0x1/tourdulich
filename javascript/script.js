




// slide tour
let currentSlide = 0;  // Chỉ số slide hiện tại

// Hàm di chuyển giữa các slide
function moveSlide(direction) {
  const slides = document.querySelector('.slides_month');  // Lấy phần chứa các slide
  const totalSlides = document.querySelectorAll('.slide_month').length;  // Tổng số slide

  // Cập nhật chỉ số slide hiện tại
  currentSlide += direction;

  // Nếu chỉ số slide vượt quá phạm vi, quay lại đầu hoặc cuối danh sách
  if (currentSlide < 0) {
    currentSlide = totalSlides - 4;  // Nếu đi quá trái, chuyển đến slide cuối cùng
  } else if (currentSlide > totalSlides - 4) {
    currentSlide = 0;  // Nếu đi quá phải, quay về slide đầu tiên
  }

  // Di chuyển phần chứa các slide, giúp các slide mới được hiển thị
  slides.style.transform = `translateX(-${currentSlide * 33.33333}%)`;  // Dịch chuyển các slide để hiện thị đúng slide
}


// end tour

// banner
let currentBanner = 0;

function moveBanner(step) {
    const bannerWrapper = document.querySelector('.banner-wrapper');
    const banners = document.querySelectorAll('.banner-container');
    const total = banners.length;

    currentBanner = (currentBanner + step + total) % total; // Điều chỉnh index của banner

    bannerWrapper.style.transform = `translateX(-${currentBanner * 100}%)`; // Trượt banner theo index

    const currentBannerContent = banners[currentBanner].querySelector('.banner-content');
    currentBannerContent.classList.remove('animate');
    void currentBannerContent.offsetWidth; // Kích hoạt lại animation
    currentBannerContent.classList.add('animate');
}

// Auto slide mỗi 2 giây
// setInterval(() => moveBanner(1), 4000);



// end banner


// responve header
// Lấy header
const header = document.querySelector('.header');

// Lấy chiều cao của viewport (100vh)
const viewportHeight = window.innerHeight;

// Theo dõi sự kiện cuộn
window.addEventListener('scroll', () => {
    // Lấy vị trí cuộn hiện tại
    const scrollPosition = window.scrollY;

    // Kiểm tra nếu vị trí cuộn >= 100vh
    if (scrollPosition >= viewportHeight) {
        header.classList.add('background-white'); // Thêm class .solid để đổi màu
    } else {
        header.classList.remove('background-white'); // Xóa class .solid để trở về trạng thái ban đầu
    }
});
// end responve


// rating
let currentRating = 0;
const totalRatings = 8; // Tổng số card
const visibleRatings = 4; // Số card hiển thị cùng lúc
const cardWidth = 330; // Chiều rộng của 1 card + margin (300px + 30px)

function moveRating(step) {
    const ratingWrapper = document.querySelector('.rating-wrapper');

    // Cập nhật vị trí hiện tại
    currentRating = currentRating + step;

    // Giới hạn vị trí để không trượt quá số card
    if (currentRating < 0) {
        currentRating = 0; // Không cho trượt về trước card đầu tiên
    } else if (currentRating > totalRatings - visibleRatings) {
        currentRating = totalRatings - visibleRatings; // Không cho trượt quá card cuối cùng
    }

    // Trượt wrapper
    ratingWrapper.style.transform = `translateX(-${currentRating * cardWidth}px)`;
}
// end rating