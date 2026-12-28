/* =========================================================
   PEOPLE PHOTO COUNTERS
   ========================================================= */
document.querySelectorAll(".person-slider").forEach(function (slider) {
    const slides =
        slider.querySelector(".person-slides");
    const counter =
        slider.querySelector(".photo-count");
    if (!slides || !counter) {
        return;
    }
    const photos =
        slides.querySelectorAll("img");
    const totalPhotos =
        photos.length;
    if (totalPhotos === 0) {
        return;
    }
    function updatePhotoCounter() {
        if (slides.clientWidth === 0) {
            return;
        }
        let currentPhoto =
            Math.round(
                slides.scrollLeft /
                slides.clientWidth
            ) + 1;
        currentPhoto =
            Math.max(
                1,
                Math.min(
                    currentPhoto,
                    totalPhotos
                )
            );
        counter.textContent =
            currentPhoto + "/" + totalPhotos;
    }
    slides.addEventListener(
        "scroll",
        updatePhotoCounter
    );
    updatePhotoCounter();
});

/* =========================================================
   PEOPLE LIKE BUTTONS
   ========================================================= */
document.querySelectorAll(".like-button").forEach(function (button) {
    button.addEventListener("click", function () {
        const count =
            button.querySelector(".like-count");
        const heart =
            button.querySelector(".heart");
        if (!count || !heart) {
            return;
        }
        const liked =
            button.classList.toggle("liked");
        button.setAttribute(
            "aria-pressed",
            liked
        );
        if (liked) {
            count.textContent =
                Number(count.textContent) + 1;
            heart.textContent = "♥";
        } else {
            count.textContent =
                Math.max(
                    0,
                    Number(count.textContent) - 1
                );
            heart.textContent = "♡";
        }
    });
});

/* =========================================================
   PEOPLE SLIDER ARROWS
   ========================================================= */
document.querySelectorAll(".person-slider").forEach(function (slider) {
    const slides =
        slider.querySelector(".person-slides");
    const previousButton =
        slider.querySelector(".slider-arrow-left");
    const nextButton =
        slider.querySelector(".slider-arrow-right");
    if (!slides) {
        return;
    }

    /* =====================================================
       PREVIOUS BUTTON
       ===================================================== */
    if (previousButton) {
        previousButton.addEventListener(
            "click",
            function () {
                slides.scrollBy({
                    left:
                        -slides.clientWidth,
                    behavior:
                        "smooth"
                });
            }
        );
    }

    /* =====================================================
       NEXT BUTTON
       ===================================================== */
    if (nextButton) {
        nextButton.addEventListener(
            "click",
            function () {
                slides.scrollBy({
                    left:
                        slides.clientWidth,
                    behavior:
                        "smooth"
                });
            }
        );
    }
});

/* =========================================================
   PEOPLE I MAY KNOW AD
   ========================================================= */
const peopleAdText =
    document.querySelector(".people-ad-text");

if (peopleAdText) {
    const advertMessages = [
        " ADVERTISE ON THIS SPACE ",
        " FOR LOW PRICES ",
        " 1 MONTH CONTRACT "
    ];

    let currentMessage = 0;

    setInterval(function () {
        peopleAdText.classList.add(
            "ad-changing"
        );

        setTimeout(function () {
            currentMessage =
                (currentMessage + 1) %
                advertMessages.length;

            peopleAdText.textContent =
                advertMessages[currentMessage];

            peopleAdText.classList.remove(
                "ad-changing"
            );
        }, 250);
    }, 3000);
}

/* =========================================================
   MY CONTACT LIST AD
   ========================================================= */
const contactAdText =
    document.querySelector(".contact-ad-text");

if (contactAdText) {
    const contactMessages = [
        " ADVERTISE ON THIS SPACE ",
        " FOR LOW PRICES ",
        " 1 MONTH CONTRACT "
    ];

    let contactCurrentMessage = 0;

    setInterval(function () {
        contactAdText.classList.add(
            "ad-changing"
        );

        setTimeout(function () {
            contactCurrentMessage =
                (contactCurrentMessage + 1) %
                contactMessages.length;

            contactAdText.textContent =
                contactMessages[
                    contactCurrentMessage
                ];

            contactAdText.classList.remove(
                "ad-changing"
            );
        }, 250);
    }, 3000);
}


/* =========================================================
   MY PLAYLIST AD
   ROTATING ADVERTISING TEXT
   ========================================================= */

const playlistAdText =
    document.querySelector(".playlist-ad-text");

if (playlistAdText) {

    const playlistMessages = [
        " ADVERTISE ON THIS SPACE ",
        " FOR LOW PRICES ",
        " 1 MONTH CONTRACT "
    ];

    let playlistCurrentMessage = 0;

    setInterval(function () {

        playlistAdText.classList.add(
            "ad-changing"
        );

        setTimeout(function () {

            playlistCurrentMessage =
                (playlistCurrentMessage + 1) %
                playlistMessages.length;

            playlistAdText.textContent =
                playlistMessages[
                    playlistCurrentMessage
                ];

            playlistAdText.classList.remove(
                "ad-changing"
            );

        }, 250);

    }, 3000);

}

/* =========================================================
   MY CONTACT LIST
   AUTOMATIC IMAGE CROSSFADE
   ========================================================= */
document.querySelectorAll(".contact-card").forEach(function (card) {
    const slides =
        card.querySelector(".contact-slides");

    if (!slides) {
        return;
    }

    const images =
        slides.querySelectorAll("img");

    if (images.length === 0) {
        return;
    }

    let currentImage = 0;

    /* =====================================================
       SHOW ONLY THE FIRST IMAGE AT START
       ===================================================== */
    images.forEach(function (image, index) {
        image.classList.toggle(
            "contact-active",
            index === 0
        );
    });

    /* =====================================================
       CHANGE IMAGE EVERY 4 SECONDS
       ===================================================== */
    if (images.length > 1) {
        setInterval(function () {

            /* REMOVE CURRENT IMAGE */
            images[currentImage].classList.remove(
                "contact-active"
            );

            /* MOVE TO NEXT IMAGE */
            currentImage =
                (currentImage + 1) %
                images.length;

            /* SHOW NEXT IMAGE */
            images[currentImage].classList.add(
                "contact-active"
            );

        }, 4000);
    }
});

/* =========================================================
   MY CONTACT LIST
   MORE / LESS BUTTONS
   ========================================================= */
document.querySelectorAll(".contact-more").forEach(function (button) {
    button.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();

        const card =
            button.closest(".contact-card");

        if (!card) {
            return;
        }

        const expanded =
            card.classList.toggle("expanded");

        /* =====================================================
           CHANGE MORE TO LESS
           ===================================================== */
        if (expanded) {
            button.textContent = "LESS";
            button.setAttribute(
                "aria-expanded",
                "true"
            );
        } else {
            button.textContent = "MORE";
            button.setAttribute(
                "aria-expanded",
                "false"
            );
        }
    });
});

/* =========================================================
   MY PLAYLIST
   CLICK CARD TO CHANGE PLAYLIST INFORMATION
   ========================================================= */
const playlistItems =
    document.querySelectorAll(".playlist-item");

const playlistInfo =
    document.querySelector(".playlist-info");

if (playlistItems.length > 0 && playlistInfo) {

    const playlistImage =
        playlistInfo.querySelector(
            ".playlist-info-image img"
        );

    const playlistTitle =
        playlistInfo.querySelector(
            ".playlist-info-details h3"
        );

    const playlistDetails =
        playlistInfo.querySelector(
            ".playlist-info-details"
        );

    /* =====================================================
       YOUTUBE BUTTON
       This is ONLY the first Listen On icon.
       ===================================================== */
    const playlistYoutubeLink =
        playlistInfo.querySelector(
            ".playlist-youtube-link"
        );

    /* =====================================================
       PLAYLIST INFORMATION
       Change these details later for each playlist
       ===================================================== */
    const playlistData = {

        1: {
            title: "Her Contact List",
            songs: "78",
            age: "22+",
            by: "Drata",
            image: "Her contact list playlist.jpg",
            youtube: "https://www.youtube.com/watch?v=y3bQfOAsnY0&list=PLSfqw2jWuXfA&index=1"
        },

        2: {
            title: "His Contact list",
            songs: "1",
            age: "20+",
            by: "Tryme",
            image: "His Contact List.jpg",
            youtube: "https://www.youtube.com/watch?v=wOxtyldjy1E&list=PLVRhgEf3H_XM"
        },

        3: {
            title: "His Bestfriend",
            songs: "20",
            age: "25+",
            by: "Ar",
            image: "Write Maan Paylist.jpg",
            youtube: "https://www.youtube.com/watch?v=V7F9du-x_ds&list=PLQu8n_M7VIC0"
        },

        4: {
            title: "Mama Mboga",
            songs: "20",
            age: "21+",
            by: "BS",
            image: "6.png",
            youtube: "https://www.youtube.com/watch?v=LYrng49zCMo&list=PLQS0ckXuEhuQ"
        },

        5: {
            title: "New Bestfriend",
            songs: "18",
            age: "20+",
            by: "sTe",
            image: "3.png",
            youtube: "https://www.youtube.com/watch?v=WcrQu5mjpME&list=PLcYMmNVLlHBs"
        },

        6: {
            title: "Mzee Mkali",
            songs: "14",
            age: "40+",
            by: "Choma Lie",
            image: "2.png",
            youtube: "https://www.youtube.com/watch?v=BfkxdKYfNfg&list=PLHAeo1tIyuM8"
        },

        7: {
            title: "Playlist 7",
            songs: "22",
            age: "21+",
            by: "tryme creatives",
            image: "YOUR-PLAYLIST-COVER-7.jpg",
            youtube: "YOUR-YOUTUBE-LINK-7"
        },

        8: {
            title: "Playlist 8",
            songs: "17",
            age: "18+",
            by: "tryme creatives",
            image: "YOUR-PLAYLIST-COVER-8.jpg",
            youtube: "YOUR-YOUTUBE-LINK-8"
        },

        9: {
            title: "Playlist 9",
            songs: "19",
            age: "18+",
            by: "tryme creatives",
            image: "YOUR-PLAYLIST-COVER-9.jpg",
            youtube: "YOUR-YOUTUBE-LINK-9"
        },

        10: {
            title: "Bestie's Bestfriend",
            songs: "34",
            age: "25",
            by: "Bashir",
            image: "Bestie Bestie playlist.jpg",
            youtube: "https://www.youtube.com/watch?v=c18441Eh_WE&list=PLJhO289VnAR0"
        },

        11: {
            title: "Her Bestfrend",
            songs: "24",
            age: "21+",
            by: "BS",
            image: "Her Bestie Playlist.jpg",
            youtube: "https://www.youtube.com/watch?v=gUbSPdTfYsw&list=PLJ6thRmW1Ba4"
        },

        12: {
            title: "Incoming",
            songs: "16",
            age: "25+",
            by: "Fix It",
            image: "Bantu Tattoos MY CONTACT LIST 8.jpg",
            youtube: "https://www.youtube.com/watch?v=FjFPy3N2tV4&list=PLI_5-DAXTgiE"
        },

    
13: {
    title: "00:3426TH122026",
    songs: "8",
    age: "20+",
    by: "tryme creatives",
    image: "7.jpg",
    youtube: "https://www.youtube.com/watch?v=3aIjM1YGOO8&list=PLV5Y5KtYf-KA"
},
14: {
    title: "Playlist 14",
    songs: "0",
    age: "18+",
    by: "tryme creatives",
    image: "YOUR-IMAGE-14.jpg",
    youtube: "YOUR-YOUTUBE-LINK-14"
},
15: {
    title: "Playlist 15",
    songs: "0",
    age: "18+",
    by: "tryme creatives",
    image: "YOUR-IMAGE-15.jpg",
    youtube: "YOUR-YOUTUBE-LINK-15"
},
16: {
    title: "Playlist 16",
    songs: "0",
    age: "18+",
    by: "tryme creatives",
    image: "YOUR-IMAGE-16.jpg",
    youtube: "YOUR-YOUTUBE-LINK-16"
},
17: {
    title: "Playlist 17",
    songs: "0",
    age: "18+",
    by: "tryme creatives",
    image: "YOUR-IMAGE-17.jpg",
    youtube: "YOUR-YOUTUBE-LINK-17"
},
18: {
    title: "Playlist 18",
    songs: "0",
    age: "18+",
    by: "tryme creatives",
    image: "YOUR-IMAGE-18.jpg",
    youtube: "YOUR-YOUTUBE-LINK-18"
}

    };

    /* =====================================================
       CHANGE INFORMATION PANEL
       ===================================================== */
    function updatePlaylistInfo(playlistNumber) {

        const data =
            playlistData[playlistNumber];

        if (!data) {
            return;
        }

        /* CHANGE LARGE IMAGE */
        if (playlistImage) {

            playlistImage.src =
                data.image;

            playlistImage.alt =
                data.title;
        }

        /* CHANGE TITLE */
        if (playlistTitle) {

            playlistTitle.textContent =
                data.title;
        }

        /* CHANGE DETAILS */
        const songs =
            playlistDetails.querySelector(
                ".playlist-songs"
            );

        const age =
            playlistDetails.querySelector(
                ".playlist-age"
            );

        const creator =
            playlistDetails.querySelector(
                ".playlist-by"
            );

        if (songs) {

            songs.textContent =
                data.songs;
        }

        if (age) {

            age.textContent =
                data.age;
        }

        if (creator) {

            creator.textContent =
                data.by;
        }

        /* =================================================
           CHANGE YOUTUBE LINK
           The same icon is reused for every playlist.
           Only its destination changes.
           ================================================= */
        if (playlistYoutubeLink) {

            playlistYoutubeLink.href =
                data.youtube || "#";
        }
    }

    /* =====================================================
       CLICK PLAYLIST CARD
       ===================================================== */
    playlistItems.forEach(function (item) {

        item.addEventListener(
            "click",
            function () {

                const playlistNumber =
                    item.getAttribute(
                        "data-playlist"
                    );

                updatePlaylistInfo(
                    playlistNumber
                );

                /* REMOVE ACTIVE FROM ALL CARDS */
                playlistItems.forEach(function (card) {

                    card.classList.remove(
                        "playlist-active"
                    );
                });

                /* ADD ACTIVE TO CLICKED CARD */
                item.classList.add(
                    "playlist-active"
                );
            }
        );
    });

    /* =====================================================
       FIRST PLAYLIST SHOWN AT START
       ===================================================== */
    updatePlaylistInfo(1);

    if (playlistItems[0]) {

        playlistItems[0].classList.add(
            "playlist-active"
        );
    }
}

/* =========================================================
   PLAYLIST SECTION
   BOUNDARY + INVISIBLE REVEAL MASK
   ========================================================= */
const playlistGrid =
    document.querySelector(".playlist-grid");

const playlistInfoElement =
    document.querySelector(".playlist-info");

const playlistContent =
    document.querySelector(".playlist-content");

let playlistBoundaryLine = null;
let playlistRevealMask = null;

/* =========================================================
   CREATE BOUNDARY LINE
   ========================================================= */
if (
    playlistContent &&
    playlistInfoElement
) {

    playlistBoundaryLine =
        document.createElement("div");

    playlistBoundaryLine.className =
        "playlist-boundary-line";

    playlistContent.appendChild(
        playlistBoundaryLine
    );

    /* =====================================================
       CREATE INVISIBLE REVEAL MASK
       ===================================================== */
    playlistRevealMask =
        document.createElement("div");

    playlistRevealMask.className =
        "playlist-reveal-mask";

    playlistContent.appendChild(
        playlistRevealMask
    );
}

/* =========================================================
   UPDATE PLAYLIST BOUNDARY
   ========================================================= */
function updatePlaylistBoundary() {

    if (
        !playlistContent ||
        !playlistInfoElement ||
        !playlistBoundaryLine
    ) {
        return;
    }

    /*
       On phone/tablet layout,
       hide the boundary and mask.
    */
    if (window.innerWidth <= 380) {

        playlistBoundaryLine.style.display =
            "none";

        if (playlistRevealMask) {

            playlistRevealMask.style.display =
                "none";
        }

        return;
    }

    playlistBoundaryLine.style.display =
        "block";

    if (playlistRevealMask) {

        playlistRevealMask.style.display =
            "block";
    }

    const contentRect =
        playlistContent.getBoundingClientRect();

    const infoRect =
        playlistInfoElement.getBoundingClientRect();

    const boundaryPosition =
        infoRect.bottom -
        contentRect.top;

    /* =====================================================
       POSITION WHITE BOUNDARY LINE
       ===================================================== */
    playlistBoundaryLine.style.top =
        boundaryPosition + "px";

    /* =====================================================
       POSITION INVISIBLE MASK
       ===================================================== */
    if (
        playlistRevealMask &&
        playlistGrid
    ) {

        const gridRect =
            playlistGrid.getBoundingClientRect();

        playlistRevealMask.style.top =
            boundaryPosition + "px";

        playlistRevealMask.style.left =
            (gridRect.left - contentRect.left) + "px";

        playlistRevealMask.style.width =
            gridRect.width + "px";

        playlistRevealMask.style.bottom =
            "0";
    }
}

/* =========================================================
   PLAYLIST CARD VISIBILITY
   Cards are NOT individually hidden anymore.
   The invisible mask creates the reveal effect.
   ========================================================= */

function updatePlaylistVisibility() {
    if (!playlistGrid) {
        return;
    }

    const cards = playlistGrid.querySelectorAll(".playlist-item");

    if (!("IntersectionObserver" in window)) {
        cards.forEach(function (card) {
            card.classList.add("playlist-visible");
        });

        updatePlaylistBoundary();
        return;
    }

    if (!playlistGrid.playlistRevealObserver) {
        playlistGrid.playlistRevealObserver =
            new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("playlist-visible");

                        playlistGrid.playlistRevealObserver.unobserve(
                            entry.target
                        );
                    }
                });
            }, {
                root: playlistGrid,
                threshold: 0.15
            });
    }

    cards.forEach(function (card) {
        if (!card.classList.contains("playlist-visible")) {
            playlistGrid.playlistRevealObserver.observe(card);
        }
    });

    updatePlaylistBoundary();
}
/* =========================================================
   INITIAL CHECK
   ========================================================= */
window.addEventListener(
    "load",
    function () {

        updatePlaylistVisibility();
        updatePlaylistBoundary();
    }
);

/* =========================================================
   UPDATE WHILE PAGE IS SCROLLING
   ========================================================= */
window.addEventListener(
    "scroll",
    function () {

        updatePlaylistBoundary();
    },
    { passive: true }
);

/* =========================================================
   UPDATE WHEN WINDOW SIZE CHANGES
   ========================================================= */
window.addEventListener(
    "resize",
    function () {

        updatePlaylistVisibility();
        updatePlaylistBoundary();
    }
);

/* =========================================================
   SMALL DELAY AFTER PAGE LOAD
   ========================================================= */
setTimeout(
    function () {

        updatePlaylistVisibility();
        updatePlaylistBoundary();
    },
    300
);





/* PLAYLIST ROW SCROLLING — ALL SCREEN SIZES */
(function () {
    const topRow = document.querySelector(".playlist-snake-top");
    const bottomRow = document.querySelector(".playlist-snake-bottom");

    if (!topRow || !bottomRow) return;

    const rows = [topRow, bottomRow];

    rows.forEach(function (row) {
        row.style.overflowX = "auto";
        row.style.overflowY = "hidden";
        row.style.webkitOverflowScrolling = "touch";
    });

    let activeRow = null;
    let animationFrame = null;
    let lastTime = 0;
    let resumeTimer = null;

    const speed = 0.8;

    function stopAnimation() {
        if (animationFrame !== null) {
            cancelAnimationFrame(animationFrame);
            animationFrame = null;
        }

        lastTime = 0;
    }

    function animate(time) {
        if (!activeRow) {
            stopAnimation();
            return;
        }

        if (lastTime) {
            const elapsed = Math.min((time - lastTime) / 16.67, 2);
            const source = activeRow;
            const target = source === topRow ? bottomRow : topRow;

            const sourceMax = source.scrollWidth - source.clientWidth;
            const targetMax = target.scrollWidth - target.clientWidth;

            if (sourceMax > 0 && targetMax > 0) {
                const direction = source.scrollLeft >= sourceMax
                    ? -1
                    : source.scrollLeft <= 0
                        ? 1
                        : source.dataset.lastDirection === "-1"
                            ? -1
                            : 1;

                target.scrollLeft = Math.max(
                    0,
                    Math.min(
                        targetMax,
                        target.scrollLeft - direction * speed * elapsed
                    )
                );
            }
        }

        lastTime = time;
        animationFrame = requestAnimationFrame(animate);
    }

    function startFollowing(source) {
        activeRow = source;
        stopAnimation();
        lastTime = 0;
        animationFrame = requestAnimationFrame(animate);

        clearTimeout(resumeTimer);
        resumeTimer = setTimeout(function () {
            activeRow = null;
            stopAnimation();
        }, 30);
    }

    rows.forEach(function (row) {
        let previousScrollLeft = row.scrollLeft;

        row.addEventListener("scroll", function () {
            const difference = row.scrollLeft - previousScrollLeft;
            previousScrollLeft = row.scrollLeft;

            if (Math.abs(difference) < 0.1) return;

            row.dataset.lastDirection = difference > 0 ? "1" : "-1";
            startFollowing(row);
        }, { passive: true });

        row.addEventListener("pointerdown", function () {
            activeRow = row;
        });

        row.addEventListener("pointerup", function () {
            clearTimeout(resumeTimer);
            resumeTimer = setTimeout(function () {
                activeRow = null;
                stopAnimation();
            }, 30);
        });

        row.addEventListener("pointercancel", function () {
            activeRow = null;
            stopAnimation();
        });
    });
})();





/* WHATSAPP STATUS AUTOMATIC IMAGE / VIDEO SWITCHING */

document.querySelectorAll(".whatsapp-status-card").forEach(function (card) {
    const media = Array.from(
        card.querySelectorAll(".whatsapp-status-image, .whatsapp-status-video")
    );

    if (media.length === 0) return;

    let currentIndex = 0;
    let switchTimer;

    function nextMedia() {
        showMedia((currentIndex + 1) % media.length);
    }

    function showMedia(index) {
        clearTimeout(switchTimer);

        media.forEach(function (item) {
            item.classList.remove("status-active", "status-hidden");

            if (item.tagName === "VIDEO") {
                item.pause();
                item.onended = null;
                item.currentTime = 0;
            }
        });

        currentIndex = index;
        const current = media[currentIndex];

        current.classList.add("status-active");

        if (current.tagName === "VIDEO") {
            current.muted = true;
            current.playsInline = true;
            current.onended = nextMedia;

            current.play().then(function () {
                // Fallback if the video does not fire its ended event.
                if (Number.isFinite(current.duration) && current.duration > 0) {
                    switchTimer = setTimeout(
                        nextMedia,
                        current.duration * 1000 + 500
                    );
                }
            }).catch(function () {
                switchTimer = setTimeout(nextMedia, 4000);
            });
        } else {
            switchTimer = setTimeout(nextMedia, 4000);
        }
    }

    showMedia(0);
});





/* =========================================
   SUPABASE CONNECTION
   TRYME CREATIVES PLAYLIST LIKES not dont post this section to chatgpt
   ========================================= */

const SUPABASE_URL = "https://kxpakoczmzaryebfygfq.supabase.co";
const SUPABASE_KEY = "sb_publishable_hg5dj-tO1IbtfTIC4c-ALA_ihLAYzvU";





/* =========================================
   TRYME CREATIVES — SUPABASE PLAYLIST LIKES
   ========================================= */

(function () {
    const button = document.querySelector(
        ".playlist-like-button"
    );

    if (!button) return;

    const heart = button.querySelector(".playlist-heart");
    const count = button.querySelector(".playlist-like-count");

    if (!heart || !count) return;

    // Give this visitor a persistent ID in this browser.
    let voterId = localStorage.getItem(
        "tryme_playlist_voter_id"
    );

    if (!voterId) {
        voterId = crypto.randomUUID();
        localStorage.setItem(
            "tryme_playlist_voter_id",
            voterId
        );
    }

    const headers = {
        "Content-Type": "application/json",
        "apikey": SUPABASE_KEY,
        "Authorization": "Bearer " + SUPABASE_KEY
    };

    let currentPlaylistId = 1;
    let requestNumber = 0;

    function showLikedState(liked) {
        button.classList.toggle("liked", liked);
        button.setAttribute("aria-pressed", String(liked));
        heart.textContent = liked ? "♥" : "♡";
    }

    async function loadPlaylist(playlistId) {
        const thisRequest = ++requestNumber;
        currentPlaylistId = Number(playlistId) || 1;

        // Reset the heart while the selected playlist loads.
        showLikedState(false);
        count.textContent = "…";

        try {
            const countResponse = await fetch(
                SUPABASE_URL +
                "/rest/v1/playlist_likes?playlist_id=eq." +
                currentPlaylistId +
                "&select=like_count",
                { headers }
            );

            if (!countResponse.ok) {
                throw new Error("Could not load playlist count");
            }

            const countRows = await countResponse.json();

            const likedResponse = await fetch(
                SUPABASE_URL +
                "/rest/v1/rpc/has_playlist_liked",
                {
                    method: "POST",
                    headers,
                    body: JSON.stringify({
                        p_playlist_id: currentPlaylistId,
                        p_voter_id: voterId
                    })
                }
            );

            if (!likedResponse.ok) {
                throw new Error("Could not check liked status");
            }

            const liked = await likedResponse.json();

            // Ignore old responses if another playlist was selected.
            if (thisRequest !== requestNumber) return;

            count.textContent = countRows.length
                ? countRows[0].like_count
                : "0";

            showLikedState(liked === true);

        } catch (error) {
            if (thisRequest !== requestNumber) return;

            console.error("Playlist likes:", error);
            count.textContent = "—";
        }
    }

    // Clicking the heart likes or unlikes the selected playlist.
    button.addEventListener("click", async function () {
        const playlistId = currentPlaylistId;
        const newLikedState =
            button.getAttribute("aria-pressed") !== "true";

        button.disabled = true;

        try {
            const response = await fetch(
                SUPABASE_URL +
                "/rest/v1/rpc/toggle_playlist_like",
                {
                    method: "POST",
                    headers,
                    body: JSON.stringify({
                        p_playlist_id: playlistId,
                        p_voter_id: voterId,
                        p_like: newLikedState
                    })
                }
            );

            if (!response.ok) {
                throw new Error("Could not save your like");
            }

            const newCount = await response.json();

            // Only update the button if this playlist is still selected.
            if (playlistId === currentPlaylistId) {
                count.textContent = newCount;
                showLikedState(newLikedState);
            }

        } catch (error) {
            console.error("Playlist like error:", error);
            alert(
                "Your like could not be saved. Please try again."
            );
        } finally {
            button.disabled = false;
        }
    });

    // Keep the heart and count in sync with playlist selection.
    document.querySelectorAll(".playlist-item").forEach(
        function (item) {
            item.addEventListener("click", function () {
                loadPlaylist(
                    item.getAttribute("data-playlist")
                );
            });
        }
    );

    // Load Playlist 1 when the page first opens.
    loadPlaylist(1);
})();







/* =========================================
   LATEST UPDATES — FULL WIDTH CAROUSEL
   ========================================= */

(function () {
    const track = document.querySelector(".updates-track");
    const carousel = document.querySelector(".updates-carousel");

    if (!track || !carousel) return;

    const cards = Array.from(track.querySelectorAll(".update-card"));
    if (!cards.length) return;

    let currentIndex = 0;
    let autoPlayTimer;

    function showCards() {
        const total = cards.length;
        const width = carousel.clientWidth;
        const mobile = window.innerWidth <= 700;

        const cardWidth = mobile ? 140 : 190;

        // Spread the outer cards toward the carousel edges.
        const maxDistance = Math.floor(total / 2);
        const edgeSpace = mobile ? 28 : 65;
        const step = Math.min(
            cardWidth * 1.05,
            Math.max(1, (width / 2 - edgeSpace) / maxDistance)
        );

        cards.forEach(function (card, index) {
            let distance = index - currentIndex;

            // Keep the cards balanced on both sides.
            if (distance >= total / 2) distance -= total;
            if (distance < -total / 2) distance += total;

            const level = Math.abs(distance);
            const scale = Math.max(0.30, 1 - level * 0.14);

            card.classList.remove("is-center", "is-near", "is-far");

            card.style.width = cardWidth + "px";
            card.style.left =
                "calc(50% + " + (distance * step) + "px)";
            card.style.zIndex = String(20 - level);
            card.style.opacity = String(Math.max(0.35, 1 - level * 0.13));
            card.style.transform =
                "translate(-50%, -50%) scale(" + scale + ")";

            if (distance === 0) {
                card.classList.add("is-center");
            } else if (level === 1) {
                card.classList.add("is-near");
            } else {
                card.classList.add("is-far");
            }
        });
    }

    function nextCard() {
        currentIndex = (currentIndex + 1) % cards.length;
        showCards();
    }

    function startAutoPlay() {
        clearInterval(autoPlayTimer);
        if (cards.length > 1) {
            autoPlayTimer = setInterval(nextCard, 4000);
        }
    }

    cards.forEach(function (card, index) {
        card.addEventListener("click", function (event) {
            if (card.getAttribute("href") === "#") {
                event.preventDefault();
            }

            currentIndex = index;
            showCards();
            startAutoPlay();
        });
    });

    window.addEventListener("resize", showCards);

    showCards();
    startAutoPlay();
})();




/* =========================================================
   WATCHLIST AD
   ROTATING ADVERTISING TEXT
   ========================================================= */

const watchlistAdText =
    document.querySelector(".watchlist-ad-text");

if (watchlistAdText) {

    const watchlistMessages = [
        " ADVERTISE ON THIS SPACE ",
        " TRYME FOR BEST WATCHLIST EXPERIENCES ",
        " 1 MONTH + CONTRACT "
    ];

    let watchlistCurrentMessage = 0;

    setInterval(function () {

        watchlistAdText.classList.add(
            "ad-changing"
        );

        setTimeout(function () {

            watchlistCurrentMessage =
                (watchlistCurrentMessage + 1) %
                watchlistMessages.length;

            watchlistAdText.textContent =
                watchlistMessages[
                    watchlistCurrentMessage
                ];

            watchlistAdText.classList.remove(
                "ad-changing"
            );

        }, 250);

    }, 3000);

}



/* =========================================
   WATCHLIST TODAY IMAGE / VIDEO SWITCHING
   ========================================= */

document.querySelectorAll(".watchlist-today-card").forEach(function (card) {

    const media = Array.from(
        card.querySelectorAll(".watchlist-today-media")
    );

    if (media.length === 0) return;

    let currentIndex = 0;
    let switchTimer;

    function nextMedia() {
        showMedia((currentIndex + 1) % media.length);
    }

    function showMedia(index) {

        clearTimeout(switchTimer);

        media.forEach(function (item) {
            item.classList.remove("status-active");

            if (item.tagName === "VIDEO") {
                item.pause();
                item.currentTime = 0;
                item.onended = null;
            }
        });

        currentIndex = index;

        const current = media[currentIndex];

        current.classList.add("status-active");

        if (current.tagName === "VIDEO") {

            current.onended = nextMedia;

            current.play().catch(function () {
                switchTimer = setTimeout(nextMedia, 4000);
            });

        } else {

            switchTimer = setTimeout(nextMedia, 4000);

        }
    }

    showMedia(0);

});

/* =====================================================
   WATCHLIST — SHOW / HIDE ALL CARD DETAILS
   ===================================================== */

document.querySelectorAll(".watchlist-cards").forEach(function (row) {

    row.addEventListener("click", function (event) {

        const eyeButton = event.target.closest(
            ".watchlist-today-icon"
        );

        if (!eyeButton || !row.contains(eyeButton)) {
            return;
        }

        const isHidden = row.classList.toggle(
            "watchlist-details-hidden"
        );

        row.querySelectorAll(".watchlist-today-icon").forEach(
            function (button) {

                button.setAttribute(
                    "aria-expanded",
                    String(!isHidden)
                );

                button.setAttribute(
                    "aria-label",
                    isHidden
                        ? "Show watchlist details"
                        : "Hide watchlist details"
                );

            }
        );

    });

});

