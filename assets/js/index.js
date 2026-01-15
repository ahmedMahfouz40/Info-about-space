// WRITE YOUR JS CODE HERE
const planetSection = document.getElementById("planets");
const launchesSection = document.getElementById("launches");
const todayInSpaceSection = document.getElementById("today-in-space");

const planesBtn = document.getElementById("plantesBtn");
const launchesBtn = document.getElementById("launchesBtn");
const todayInSpaceBtn = document.getElementById("today-in-space-btn");

// ? function to reset Buttons and update style of button when clicking on one of them
function resetButtons() {
  [planesBtn, launchesBtn, todayInSpaceBtn].forEach((btn) => {
    btn.classList.remove("bg-blue-500/10", "text-blue-400");
    btn.classList.add("text-slate-300", "hover:bg-slate-800");
  });
}

// ? function to get Today's Date
function getTodayDate() {
  const today = new Date();
  return today.toISOString().split("T")[0];
}

// ? Done!
// ? function to get a daily picture from space
async function getPictureToday() {
  const API_KEY = "DEMO_KEY";
  const date = getTodayDate();
  const response = await fetch(
    `https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY&date=${date}`
  );
  const data = await response.json();
  const image = data.hdrul || data.url;
  console.log(data, "From Picture section");
  document.getElementById("apod-date-input").setAttribute("value", date);
  document.getElementById("apod-image").src = image;
  document.getElementById("apod-title").innerHTML = data.title;
  document.getElementById("apod-explanation").innerHTML = data.explanation;
  document.getElementById("apod-date-detail").innerText = data.date;
  document.getElementById("apod-copyright").innerText = data.copyright;
  document.getElementById("apod-date-info").innerText = data.date;
  document.getElementById("apod-media-type").innerText = data.media_type;

  launchesSection.classList.add("hidden");
  planetSection.classList.add("hidden");
  todayInSpaceSection.classList.remove("hidden");
}
// ? Done!
// ? function to get first 10 lanches to gotta space
async function getLaunches() {
  let response = await fetch(
    "https://lldev.thespacedevs.com/2.3.0/launches/upcoming"
  );
  let data = await response.json();
  let Launches = data.results;
  console.log(Launches);

  // get first rocket to put it on the top of the Launches Section
  (function () {
    document.querySelector("h3.title").innerHTML = Launches[0].name;
    document.querySelector("span.service").innerHTML =
      Launches[0].launch_service_provider.name;
    document.querySelector(".rocketName").innerHTML =
      Launches[0].rocket.configuration.name;
    const launchTime = new Date(Launches[0].net);
    function getDaysUntilLaunch() {
      const now = new Date();
      const diffMs = launchTime - now;
      const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

      if (diffDays > 0) {
        return diffDays;
      } else if (diffDays === 0) {
        return "Today";
      } else {
        return "Launched";
      }
    }
    const daysLeft = getDaysUntilLaunch();
    document.getElementById("days-count").innerText = daysLeft;
    document.getElementById("days-text").innerText =
      daysLeft === 1 ? "Day Until Launch" : "Days Until Launch";
    let dateFormate = new Date(Launches[0].net).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    let timeFormate =
      new Date(Launches[0].net).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: "UTC",
      }) + " UTC";
    document.querySelector(".launchDate").innerHTML = dateFormate;
    document.querySelector(".rocketTime").innerHTML = timeFormate;
    document.querySelector("#rockeLocation").innerHTML =
      Launches[0].pad.location.name;
    document.querySelector("#rocketCountry").innerHTML =
      Launches[0].pad.location.country.name;
    document.querySelector("#rocketDesc").innerHTML =
      Launches[0].mission.description;
    let rocketImage =
      Launches[0].image?.image_url || "./assets/images/launch-placeholder.png";

    document.getElementById("imageRocket").innerHTML = ` 
                    <img
                      src="${rocketImage}"
                      alt="rocket"
                      width="100%"
                      onerror="this.onerror=null; this.src='./assets/images/launch-placeholder.png';"
                  >`;
  })();

  let htmlMarkup = "";
  for (let i = 1; i < Launches.length; i++) {
    let formatedDate = new Date(Launches[i].net).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    let formateTime =
      new Date(Launches[i].net).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: "UTC",
      }) + " UTC";

    let rocketImageUrl =
      Launches[i].image?.image_url || "./assets/images/launch-placeholder.png";

    htmlMarkup += `
        <div
        
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div
              style="height: 200px; overflow:hidden; "
                class="relative  bg-slate-900/50 flex items-center justify-center"
              >
                  <img
                      src="${rocketImageUrl}"
                      alt="rocket"
                      width="100%"
                      height: 100%;
                      onerror="this.onerror=null; this.src='./assets/images/launch-placeholder.png';"
                  >
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                    ${Launches[i].status.abbrev}
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                    ${Launches[i].mission.name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${Launches[i].launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${formatedDate}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${formateTime}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${Launches[i].rocket.configuration.name}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${Launches[i].pad.location.name}</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>
        `;
  }
  document.getElementById("launches-grid").innerHTML = htmlMarkup;

  // ? replace sections
  todayInSpaceSection.classList.add("hidden");
  planetSection.classList.add("hidden");
  launchesSection.classList.remove("hidden");
}

// ? not ready (because its has a problem with api link)
async function getPlanets() {
  let response = await fetch(
    "https://solar-system-opendata-proxy.vercel.app/api/planets"
  );
  let data = await response.json();
  let bodies = data.bodies;
  console.log(bodies);

  launchesSection.classList.add("hidden");
  todayInSpaceSection.classList.add("hidden");
  planetSection.classList.remove("hidden");
}

// ? this when the user open the page (show him first section => "Today's picture from space")
document.addEventListener("DOMContentLoaded", () => {
  getPictureToday();
  resetButtons();
  todayInSpaceBtn.classList.add("bg-blue-500/10", "text-blue-400");
});

// ! these are buttons job when we click on one of them
planesBtn.addEventListener("click", () => {
  getPlanets();
  resetButtons();
  planesBtn.classList.add("bg-blue-500/10", "text-blue-400");
});

launchesBtn.addEventListener("click", () => {
  getLaunches();
  resetButtons();
  launchesBtn.classList.add("bg-blue-500/10", "text-blue-400");
});

todayInSpaceBtn.addEventListener("click", () => {
  getPictureToday();
  resetButtons();
  todayInSpaceBtn.classList.add("bg-blue-500/10", "text-blue-400");
});
