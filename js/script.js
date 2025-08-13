const words = ["EXPERIANCES","MEMORIES", "ADVENTURE"];
const wordEl = document.getElementById("word");
let i = 0;

function flipWord() {
  // Flip out
  gsap.to(wordEl, {
    duration: 0.5,
    rotationX: 90,
    ease: "power1.in",
    onComplete: () => {
      // Change text
      i = (i + 1) % words.length;
      wordEl.textContent = words[i];

      // Flip in
      gsap.fromTo(wordEl, 
        { rotationX: -90 }, 
        { duration: 0.5, rotationX: 0, ease: "power1.out" }
      );
    }
  });
}

// Change word every 2 seconds
setInterval(flipWord, 2000);

//Sliders

$('.multiple-items').slick({
  infinite: true,
  slidesToShow: 2,
  slidesToScroll: 1,
  dots: true,
  autoplay: true,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        infinite: true,
        dots: true
      }
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }

  ]
});

$('.categories-slide').slick({
  infinite: true,
  slidesToShow: 4,
  slidesToScroll: 1,
  arrows:true,
  dots: true,
  
  autoplay: true,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        infinite: true,
        dots: true
      }
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }

  ]
});

const festivalData = {
  holi: {
    img: "images/Holi.png",
    title: "Celebrate Holi in Indian Style",
    location: "Vrindavan & Mathura, Uttar Pradesh",
    duration: "5 Nights • 6 Days"
  },
  diwali: {
    img: "images/Holi.png",
    title: "Diwali – Festival of Lights",
    location: "Varanasi, Uttar Pradesh",
    duration: "4 Nights • 5 Days"
  },
  ganesh: {
    img: "images/Holi.png",
    title: "Ganesh Chaturthi Celebrations",
    location: "Mumbai, Maharashtra",
    duration: "3 Nights • 4 Days"
  },
  dussehra: {
    img: "images/Holi.png",
    title: "Experience Dussehra",
    location: "Mysore, Karnataka",
    duration: "5 Nights • 6 Days"
  },
  krishna: {
    img: "images/Holi.png",
    title: "Krishna Janmashtami Festival",
    location: "Mathura, Uttar Pradesh",
    duration: "2 Nights • 3 Days"
  }
};

document.querySelectorAll("#festivalMenu li").forEach(item => {
  item.addEventListener("click", () => {
    document.querySelectorAll("#festivalMenu li").forEach(li => {
      li.classList.remove("active");
      li.textContent = li.textContent.replace("→ ", "");
    });

    item.classList.add("active");
    item.textContent = "→ " + item.textContent.trim();

    const data = festivalData[item.dataset.festival];
    document.getElementById("festivalImage").src = data.img;
    document.getElementById("festivalTitle").textContent = data.title;
    document.getElementById("festivalLocation").textContent = data.location;
    document.getElementById("festivalDuration").textContent = data.duration;
  });
});


document.querySelectorAll('.video-card video').forEach(video => {
  video.addEventListener('mouseenter', () => {
    video.play();
  });
  video.addEventListener('mouseleave', () => {
    video.pause();
    video.currentTime = 0; // reset to start
  });
});

document.querySelector('.nav-btn.prev').addEventListener('click', () => {
  console.log("Previous slide");
});
document.querySelector('.nav-btn.next').addEventListener('click', () => {
  console.log("Next slide");
});