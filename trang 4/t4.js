// DỮ LIỆU PHIM
const movies = [
    {
        id: "m1",
        title: "Vương Triều Cuối Cùng",
        genre: "Hành Động, Cổ Trang",
        genresFull: "Hành động • Kịch tính • Lịch sử",
        rating: "T16",
        imdb: "8.9",
        duration: "2h 15m",
        image: "https://via.placeholder.com/380x570/8b5f22/f7ddb0?text=Poster+01",
        cover: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2000",
        desc: "Một thợ săn ký ức phải dẫn đầu cuộc hành trình xuyên không gian để bảo vệ bí mật cuối cùng của vương triều.",
        director: "Christopher Nolan",
        cast: "Leonardo DiCaprio, Cillian Murphy",
        date: "22/12/2026",
        lang: "Tiếng Anh (Phụ đề Việt)",
        format: "2D, IMAX",
        schedules: [
            { cinema: "Cinema Stage - Quận 1", times: ["09:00", "13:30", "19:00"] },
            { cinema: "Cinema Stage - Thảo Điền", times: ["11:00", "20:30"] }
        ]
    },
    {
        id: "m2",
        title: "Vùng Đất Kỳ Diệu",
        genre: "Hoạt Hình, Phiêu Lưu",
        rating: "P",
        imdb: "8.4",
        image: "https://via.placeholder.com/380x570/3f4f8f/d9ddff?text=Poster+02",
        desc: "Hành trình đầy màu sắc của những sinh vật huyền bí.",
        schedules: [{ cinema: "Cinema Stage - Quận 7", times: ["10:15", "14:45"] }]
    },
    {
        id: "m3",
        title: "Hố Đen Tử Thần",
        genre: "Viễn Tưởng, Kinh Dị",
        rating: "T18",
        imdb: "8.2",
        image: "https://via.placeholder.com/380x570/173244/95e2ff?text=Poster+03"
    },
    {
        id: "m4",
        title: "Giai Điệu Paris",
        genre: "Tình Cảm, Nhạc kịch",
        rating: "T13",
        imdb: "7.9",
        image: "https://via.placeholder.com/380x570/4e2f37/fedfb8?text=Poster+04"
    },
    {
        id: "m5",
        title: "Tốc Độ Vô Hạn 9",
        genre: "Hành Động, Đua xe",
        rating: "T16",
        imdb: "7.6",
        image: "https://via.placeholder.com/380x570/1f3e60/b8dfff?text=Poster+05"
    }
];

// TRẠNG THÁI ỨNG DỤNG
let currentBooking = {
    movie: null,
    cinema: "",
    time: "",
    seats: [],
    total: 0
};

// 1. RENDER TRANG CHỦ
function renderHome() {
    const list = document.getElementById("nowShowingList");
    list.innerHTML = movies.map(m => `
        <div class="movie-card" onclick="openModal('${m.id}')">
            <img src="${m.image}" alt="${m.title}">
            <div class="movie-info">
                <span class="rating-pill">${m.rating}</span>
                <h3 style="font-size:15px">${m.title}</h3>
                <p style="font-size:12px; color:#9da6bb">${m.genre}</p>
            </div>
        </div>
    `).join("");

    // Render danh sách sắp chiếu (demo)
    document.getElementById("comingSoonList").innerHTML = list.innerHTML;
}

// 2. MODAL CHI TIẾT
function openModal(id) {
    const m = movies.find(x => x.id === id);
    if(!m) return;
    currentBooking.movie = m;

    document.getElementById("detCover").src = m.cover || m.image;
    document.getElementById("detPoster").src = m.image;
    document.getElementById("detTitle").textContent = m.title;
    document.getElementById("detAge").textContent = m.rating;
    document.getElementById("detImdb").textContent = m.imdb || "8.0";
    document.getElementById("detTime").textContent = m.duration || "2h 00m";
    document.getElementById("detGenre").textContent = m.genresFull || m.genre;
    document.getElementById("detDesc").textContent = m.desc || "Nội dung đang cập nhật...";
    document.getElementById("detDirector").textContent = m.director || "Đang cập nhật";
    document.getElementById("detCast").textContent = m.cast || "Đang cập nhật";
    document.getElementById("detDate").textContent = m.date || "Sắp chiếu";
    document.getElementById("detLang").textContent = m.lang || "Phụ đề Việt";
    document.getElementById("detFormat").textContent = m.format || "2D";

    const schedHtml = m.schedules ? m.schedules.map(s => `
        <div class="schedule-row">
            <div><b>${s.cinema}</b></div>
            <div style="display:flex; gap:10px">
                ${s.times.map(t => `<span class="time-btn" onclick="startBooking('${s.cinema}', '${t}')">${t}</span>`).join("")}
            </div>
        </div>
    `).join("") : "<p>Chưa có lịch chiếu.</p>";
    
    document.getElementById("detSchedule").innerHTML = schedHtml;
    document.getElementById("movieDetailModal").classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    document.getElementById("movieDetailModal").classList.remove("active");
    document.body.style.overflow = "";
}

// 3. CHUYỂN SANG ĐẶT GHẾ (HÌNH 3)
function startBooking(cinema, time) {
    currentBooking.cinema = cinema;
    currentBooking.time = time;
    currentBooking.seats = [];
    currentBooking.total = 0;

    closeModal();
    showSection('booking-section');
    renderSeats();
    updateSummary();
}

function showSection(id) {
    document.querySelectorAll('.app-section').forEach(s => s.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
    window.scrollTo(0,0);
}

function renderSeats() {
    const grid = document.getElementById("seatGrid");
    grid.innerHTML = "";
    for (let i = 1; i <= 48; i++) {
        const isVip = i > 12 && i <= 36;
        const isTaken = [5, 12, 24].includes(i);
        const seat = document.createElement("div");
        seat.className = `seat ${isVip ? 'vip' : ''} ${isTaken ? 'taken' : ''}`;
        seat.textContent = isTaken ? "X" : i;
        if(!isTaken) {
            seat.onclick = () => toggleSeat(seat, i, isVip ? 120000 : 80000);
        }
        grid.appendChild(seat);
    }
}

function toggleSeat(el, num, price) {
    el.classList.toggle("selected");
    const idx = currentBooking.seats.indexOf(num);
    if (idx > -1) {
        currentBooking.seats.splice(idx, 1);
        currentBooking.total -= price;
    } else {
        currentBooking.seats.push(num);
        currentBooking.total += price;
    }
    updateSummary();
}

function updateSummary() {
    const side = document.getElementById("bookingSummary");
    const m = currentBooking.movie;
    side.innerHTML = `
        <img src="${m.image}" style="width:100%; border-radius:10px; margin-bottom:15px">
        <h3 style="margin-bottom:5px">${m.title}</h3>
        <p style="color:var(--accent); font-size:13px">${m.rating} • 2D Phụ đề</p>
        <hr style="margin:15px 0; opacity:0.1">
        <div style="font-size:14px; margin-bottom:10px">
            <p>Rạp: <b>${currentBooking.cinema}</b></p>
            <p>Suất: <b>${currentBooking.time}</b> • Hôm nay</p>
            <p>Ghế: <b>${currentBooking.seats.join(", ") || "Chưa chọn"}</b></p>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:20px">
            <span>TỔNG CỘNG</span>
            <h2 style="color:var(--accent)">${currentBooking.total.toLocaleString()}đ</h2>
        </div>
        <button class="btn btn-primary" style="width:100%; margin-top:20px" 
            ${currentBooking.seats.length === 0 ? 'disabled' : ''} 
            onclick="goToSuccess()">TIẾP TỤC THANH TOÁN</button>
    `;
}

// 4. TRANG THÀNH CÔNG (HÌNH 4)
function goToSuccess() {
    const m = currentBooking.movie;
    document.getElementById("finalTicketInfo").innerHTML = `
        <h4 style="color:var(--accent)">${m.rating} - PHỤ ĐỀ</h4>
        <h2 style="margin:10px 0">${m.title}</h2>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:15px; font-size:13px">
            <div><p>THỜI GIAN</p><b>${currentBooking.time}</b><br><small>24/05/2024</small></div>
            <div><p>PHÒNG CHIẾU</p><b>CINEMA 04</b><br><small>Tầng 3</small></div>
            <div><p>SỐ GHẾ</p><b>${currentBooking.seats.join(", ")}</b></div>
            <div><p>MÃ ĐẶT VÉ</p><b>CS-992811</b></div>
        </div>
        <div style="margin-top:20px; text-align:center; background:white; padding:10px; display:inline-block; border-radius:10px">
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=CinemaStage" alt="QR">
        </div>
    `;
    
    document.getElementById("finalPaymentInfo").innerHTML = `
        <h3>Chi tiết thanh toán</h3>
        <div style="display:flex; justify-content:space-between; margin-top:15px">
            <span>Giá vé</span><b>${currentBooking.total.toLocaleString()}đ</b>
        </div>
        <div style="display:flex; justify-content:space-between">
            <span>Combo</span><b>0đ</b>
        </div>
        <hr style="margin:15px 0; opacity:0.1">
        <div style="display:flex; justify-content:space-between">
            <span>Tổng cộng</span><h3 style="color:var(--accent)">${currentBooking.total.toLocaleString()}đ</h3>
        </div>
        <p style="font-size:11px; color:#666; margin-top:15px">Thanh toán qua Ví MoMo lúc 14:22</p>
    `;
    
    showSection('success-section');
}

// Khởi tạo
renderHome();