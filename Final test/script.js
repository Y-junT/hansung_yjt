document.addEventListener("DOMContentLoaded", () => {
    // =========================================================
    // 1. 로그인 페이지 이벤트 (submit)
    // =========================================================
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const idVal = document.getElementById("loginId").value.trim();
            const pwVal = document.getElementById("loginPw").value.trim();
            const msgEl = document.getElementById("loginMsg");

            if (idVal === "2304014" && pwVal === "2304014") {
                sessionStorage.setItem("loggedInUser", "2304014");
                msgEl.style.color = "#16A34A";
                msgEl.textContent = "✅ 로그인 성공! 양준태님의 프로필 페이지로 이동합니다...";
                setTimeout(() => {
                    window.location.href = "profile.html?user=2304014";
                }, 500);
                return;
            }

            const savedProfile = JSON.parse(localStorage.getItem("customUserProfile") || "null");
            if (savedProfile && idVal === savedProfile.userid && pwVal === savedProfile.userpw) {
                sessionStorage.setItem("loggedInUser", savedProfile.userid);
                msgEl.style.color = "#16A34A";
                msgEl.textContent = `✅ 로그인 성공! ${savedProfile.username}님의 프로필로 이동합니다...`;
                setTimeout(() => {
                    window.location.href = "profile.html?user=custom";
                }, 500);
                return;
            }

            msgEl.style.color = "#DC2626";
            msgEl.textContent = "❌ 아이디 또는 비밀번호가 일치하지 않습니다. (기본 계정: 2304014)";
        });
    }

    // =========================================================
    // 2. 회원가입 페이지 이벤트 (keyup, change, click, submit, reset)
    // =========================================================
    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
        // (1) 비밀번호 실시간 일치 확인 (keyup 이벤트)
        const pwInput = document.getElementById("userpw");
        const pwChkInput = document.getElementById("userpw_chk");
        const pwCheckMsg = document.getElementById("pwCheckMsg");

        pwChkInput.addEventListener("keyup", () => {
            if (!pwChkInput.value) {
                pwCheckMsg.textContent = "";
                return;
            }
            if (pwInput.value === pwChkInput.value) {
                pwCheckMsg.style.color = "#16A34A";
                pwCheckMsg.textContent = "✔ 비밀번호가 일치합니다.";
            } else {
                pwCheckMsg.style.color = "#DC2626";
                pwCheckMsg.textContent = "✖ 비밀번호가 다릅니다.";
            }
        });

        // (2) 프로필 사진 업로드 미리보기 (change 이벤트)
        const photoInput = document.getElementById("profilePhotoInput");
        const previewImg = document.getElementById("photoPreviewImg");
        let uploadedPhotoDataUrl = "profile.jpg";

        photoInput.addEventListener("change", (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    uploadedPhotoDataUrl = event.target.result;
                    previewImg.src = uploadedPhotoDataUrl;
                };
                reader.readAsDataURL(file);
            }
        });

        // (3) 관심사 '+' 버튼 추가 및 '-' 버튼 삭제 (click 이벤트)
        const interestContainer = document.getElementById("interestContainer");
        const addInterestBtn = document.getElementById("addInterestBtn");

        addInterestBtn.addEventListener("click", () => {
            const newRow = document.createElement("div");
            newRow.className = "dynamic-row";
            newRow.innerHTML = `
                <input type="text" name="custom_interest[]" class="interest-input" placeholder="추가 관심사 내용을 입력하세요">
                <button type="button" class="btn-icon-minus remove-interest-btn" title="관심사 칸 삭제">-</button>
            `;
            interestContainer.appendChild(newRow);
        });

        interestContainer.addEventListener("click", (e) => {
            if (e.target.classList.contains("remove-interest-btn")) {
                const rows = interestContainer.querySelectorAll(".dynamic-row");
                if (rows.length > 1) {
                    e.target.parentElement.remove();
                } else {
                    rows[0].querySelector("input").value = "";
                    alert("기본 입력 칸 1개는 유지됩니다. 내용을 비웠습니다.");
                }
            }
        });

        // (4) 취미 '+' 버튼 추가 및 '-' 버튼 삭제 (click 이벤트)
        const hobbyContainer = document.getElementById("hobbyContainer");
        const addHobbyBtn = document.getElementById("addHobbyBtn");

        addHobbyBtn.addEventListener("click", () => {
            const newRow = document.createElement("div");
            newRow.className = "dynamic-row";
            newRow.innerHTML = `
                <input type="text" name="custom_hobby[]" class="hobby-input" placeholder="추가 취미를 입력하세요">
                <button type="button" class="btn-icon-minus remove-hobby-btn" title="취미 칸 삭제">-</button>
            `;
            hobbyContainer.appendChild(newRow);
        });

        hobbyContainer.addEventListener("click", (e) => {
            if (e.target.classList.contains("remove-hobby-btn")) {
                const rows = hobbyContainer.querySelectorAll(".dynamic-row");
                if (rows.length > 1) {
                    e.target.parentElement.remove();
                } else {
                    rows[0].querySelector("input").value = "";
                    alert("기본 입력 칸 1개는 유지됩니다. 내용을 비웠습니다.");
                }
            }
        });

        // (5) 요일(월~토 / 온라인) 선택 연동 (change 이벤트)
        const ttDaySelect = document.getElementById("ttDay");
        const ttPeriodSelect = document.getElementById("ttPeriod");

        ttDaySelect.addEventListener("change", () => {
            if (ttDaySelect.value === "온라인") {
                ttPeriodSelect.value = "온라인 강의";
            } else if (ttPeriodSelect.value === "온라인 강의") {
                ttPeriodSelect.value = "1교시 (09:00~10:15)";
            }
        });

        // (6) 시간표 항목 추가 및 태그 삭제 (click 이벤트)
        const scheduleList = [];
        const addScheduleBtn = document.getElementById("addScheduleBtn");
        const addedScheduleListEl = document.getElementById("addedScheduleList");

        const renderScheduleTags = () => {
            addedScheduleListEl.innerHTML = scheduleList
                .map(
                    (s, idx) => `
                    <li>
                        <span>[${s.day}] ${s.day === "온라인" ? "비대면" : s.period} - ${s.subject}</span>
                        <button type="button" class="tag-del-btn" data-index="${idx}" title="삭제">×</button>
                    </li>
                `
                )
                .join("");
        };

        addScheduleBtn.addEventListener("click", () => {
            const day = ttDaySelect.value;
            const period = ttPeriodSelect.value;
            const subject = document.getElementById("ttSubject").value.trim();

            if (!subject) {
                alert("수업명을 먼저 입력해 주세요!");
                document.getElementById("ttSubject").focus();
                return;
            }

            scheduleList.push({ day, period, subject });
            renderScheduleTags();
            document.getElementById("ttSubject").value = "";
        });

        addedScheduleListEl.addEventListener("click", (e) => {
            if (e.target.classList.contains("tag-del-btn")) {
                const idx = Number(e.target.dataset.index);
                scheduleList.splice(idx, 1);
                renderScheduleTags();
            }
        });

        // (7) 폼 초기화 이벤트 (reset)
        signupForm.addEventListener("reset", () => {
            previewImg.src = "profile.jpg";
            uploadedPhotoDataUrl = "profile.jpg";
            pwCheckMsg.textContent = "";
            scheduleList.length = 0;
            addedScheduleListEl.innerHTML = "";
        });

        // (8) 회원가입 제출 처리 (submit)
        signupForm.addEventListener("submit", (e) => {
            e.preventDefault();

            if (pwInput.value !== pwChkInput.value) {
                alert("비밀번호 확인이 일치하지 않습니다.");
                pwChkInput.focus();
                return;
            }

            const selectedCats = Array.from(
                document.querySelectorAll('input[name="interest_cat"]:checked')
            ).map((cb) => cb.value);

            const customInterests = Array.from(
                document.querySelectorAll(".interest-input")
            )
                .map((inp) => inp.value.trim())
                .filter((val) => val !== "");

            // 선택된 큰 타이틀과 직접 입력한 관심사 내용을 조합
            const combinedInterests = [];
            if (selectedCats.length > 0 && customInterests.length > 0) {
                combinedInterests.push(`[카테고리: ${selectedCats.join(", ")}]`);
                combinedInterests.push(...customInterests);
            } else if (customInterests.length > 0) {
                combinedInterests.push(...customInterests);
            } else if (selectedCats.length > 0) {
                combinedInterests.push(...selectedCats);
            } else {
                combinedInterests.push("웹프로그래밍", "자기계발");
            }

            const customHobbies = Array.from(
                document.querySelectorAll(".hobby-input")
            )
                .map((inp) => inp.value.trim())
                .filter((val) => val !== "");

            const profileData = {
                userid: document.getElementById("userid").value.trim(),
                userpw: pwInput.value.trim(),
                username: document.getElementById("username").value.trim(),
                useremail: document.getElementById("useremail").value.trim(),
                usertel: document.getElementById("usertel").value.trim(),
                birth: document.getElementById("birth").value,
                major: document.getElementById("major").value.trim(),
                grade: document.querySelector('input[name="grade"]:checked').value,
                job: document.getElementById("job").value.trim() || "대학생 (재학 중)",
                motto: document.getElementById("motto").value.trim() || "오늘도 한 걸음 더 성장하자!",
                homepageUrl: document.getElementById("homepageUrl").value.trim() || "https://www.hansung.ac.kr",
                photo: uploadedPhotoDataUrl,
                interests: combinedInterests,
                hobbies: customHobbies.length ? customHobbies : ["음악 감상", "맛집 탐방"],
                schedules: scheduleList
            };

            localStorage.setItem("customUserProfile", JSON.stringify(profileData));
            alert(`${profileData.username}님의 회원가입이 완료되었습니다! 생성된 프로필 페이지로 이동합니다.`);
            window.location.href = "profile.html?user=custom";
        });
    }

    // =========================================================
    // 3. 프로필 페이지 상단 메뉴 탭 및 데이터 렌더링 (click, mouseover)
    // =========================================================
    const profileMenuBar = document.querySelector(".profile-menu-bar");
    if (profileMenuBar) {
        const tabs = profileMenuBar.querySelectorAll(".menu-tab");
        tabs.forEach((tab) => {
            tab.addEventListener("click", () => {
                tabs.forEach((t) => t.classList.remove("active"));
                tab.classList.add("active");
            });
        });

        const params = new URLSearchParams(window.location.search);
        if (params.get("user") === "custom") {
            const custom = JSON.parse(localStorage.getItem("customUserProfile") || "null");
            if (custom) {
                document.getElementById("profileMainTitle").textContent = `${custom.username}님의 프로필`;
                document.getElementById("profileSlogan").textContent = `“${custom.motto}”`;
                document.getElementById("displayProfileImg").src = custom.photo;
                document.getElementById("photoCaption").textContent = `📸 ${custom.username}님의 등록 사진`;

                document.getElementById("dispName").innerHTML = `<strong>${custom.username}</strong> (ID: ${custom.userid})`;
                document.getElementById("dispContact").textContent = `${custom.usertel} / ${custom.useremail}`;
                document.getElementById("dispBirth").textContent = custom.birth;
                document.getElementById("dispMotto").textContent = custom.motto;

                document.getElementById("dispMajor").innerHTML = `<strong>${custom.major}</strong>`;
                document.getElementById("dispDoubleMajor").textContent = "회원가입 시 입력한 전공 기준";
                document.getElementById("dispGrade").textContent = custom.grade;

                document.getElementById("dispCompany").textContent = custom.job;
                document.getElementById("dispJob").textContent = custom.job;

                document.getElementById("dispLikesList").innerHTML = custom.interests
                    .map((item) => `<li>${item}</li>`)
                    .join("");
                document.getElementById("dispHobbyList").innerHTML = custom.hobbies
                    .map((item) => `<li>${item}</li>`)
                    .join("");

                const offlineSchedules = (custom.schedules || []).filter((s) => s.day !== "온라인");
                const onlineSchedules = (custom.schedules || []).filter((s) => s.day === "온라인");

                const tbody = document.getElementById("timetableBody");
                if (offlineSchedules.length > 0) {
                    tbody.innerHTML = offlineSchedules
                        .map(
                            (s) => `
                            <tr>
                                <th>${s.period}</th>
                                <td>${s.day === "월" ? s.subject : "-"}</td>
                                <td>${s.day === "화" ? s.subject : "-"}</td>
                                <td>${s.day === "수" ? s.subject : "-"}</td>
                                <td>${s.day === "목" ? s.subject : "-"}</td>
                                <td>${s.day === "금" ? s.subject : "-"}</td>
                                <td>${s.day === "토" ? s.subject : "-"}</td>
                            </tr>
                        `
                        )
                        .join("");
                } else {
                    tbody.innerHTML = `
                        <tr>
                            <th>주간 / 야간</th>
                            <td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td>
                        </tr>
                    `;
                }

                document.getElementById("dispOnlineText").textContent =
                    onlineSchedules.length > 0
                        ? onlineSchedules.map((s) => s.subject).join(", ")
                        : "등록된 온라인 수업 없음";

                document.getElementById("dispLinksGrid").innerHTML = `
                    <a href="${custom.homepageUrl}" target="_blank" class="link-card">
                        <div class="link-icon">🌐</div>
                        <div class="link-text">
                            <strong>등록한 홈페이지 링크</strong>
                            <p>${custom.homepageUrl}</p>
                        </div>
                    </a>
                    <a href="https://www.hansung.ac.kr" target="_blank" class="link-card">
                        <div class="link-icon">🏫</div>
                        <div class="link-text">
                            <strong>한성대학교 홈페이지</strong>
                            <p>학교 공식 포털 바로가기</p>
                        </div>
                    </a>
                `;
            }
        }
    }

    // 프로필 사진 마우스 오버 안내 문구 변경 (mouseover / mouseout 이벤트)
    const profileImg = document.getElementById("displayProfileImg");
    const photoCaption = document.getElementById("photoCaption");
    if (profileImg && photoCaption) {
        const originText = photoCaption.textContent;
        profileImg.addEventListener("mouseover", () => {
            photoCaption.textContent = "✨ 한성대 비즈니스컨설팅 · AI소프트웨어 복수전공!";
        });
        profileImg.addEventListener("mouseout", () => {
            photoCaption.textContent = originText;
        });
    }
});