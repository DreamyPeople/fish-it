const radioContainer = document.getElementById('fishRadioList');
radioContainer.innerHTML = '';

fishList.forEach(f => {
  const box = document.createElement("div");
  box.className = "fish-box";

  const radio = document.createElement("input");
  radio.type = "radio";
  radio.name = "fish";
  radio.value = f.rarity;
  radio.dataset.name = f.name;
  radio.style.display = "none";

  const img = document.createElement("img");
  img.src = `img/${f.image}`;
  img.alt = f.name;

  const label = document.createElement("div");
  label.textContent = `${f.name} (${f.rarity.toLocaleString()})`;

  box.appendChild(radio);
  box.appendChild(img);
  box.appendChild(label);

  box.addEventListener("click", () => {
    document.querySelectorAll('.fish-box')
      .forEach(b => b.classList.remove('selected'));
    radio.checked = true;
    box.classList.add('selected');
  });
  radioContainer.appendChild(box);
});

function calculateChance() {
  const luck = parseFloat(document.getElementById("luckInput").value);
  const selected = document.querySelector("input[name='fish']:checked");

  if (isNaN(luck)) {
    document.getElementById("resultBox").textContent =
      "Masukkan angka luck terlebih dahulu.";
    return;
  }

  if (!selected) {
    document.getElementById("resultBox").textContent =
      "Pilih ikan terlebih dahulu.";
    return;
  }

  const rarity = parseFloat(selected.value);
  const fishName = selected.dataset.name; // ambil nama ikan
  const chance = ((1 / rarity) * (1 + luck / 100) * 100).toFixed(8);
  const chanceDecimal = (1 / rarity) * (1 + luck / 100); // bukan persen
  const expectedCasts = Math.round(1 / chanceDecimal);
  const resultBox = document.getElementById("resultBox");
  animateNumber(parseFloat(chance), 900, (val) => {
      resultBox.innerHTML = `
          Peluang mendapatkan <span class="fish-name-gradient">${fishName}</span>:
          <span class="fish-name-gradient">${val.toFixed(8)}%</span> per cast<br><br>
          Rata-rata membutuhkan sekitar:
          <span class="fish-name-gradient">${expectedCasts.toLocaleString()}</span> cast untuk mendapatkan ikan <span class="fish-name-gradient">${fishName}</span>.
      `;
  });
}

async function loadLastCommit() {
    const username = "DreamyPeople";
    const repo = "fish-it";
    const file = "js/fishlist.js";

    try {
        const res = await fetch(`https://api.github.com/repos/${username}/${repo}/commits?path=${file}&page=1&per_page=1`);
        const data = await res.json();
        const commitDate = new Date(data[0].commit.author.date);
        document.getElementById("last-updated").innerHTML = `Data terakhir diperbarui pada: <strong>${formatTanggalIndonesia(commitDate)}</strong>`;
    } catch (err) {
        document.getElementById("last-updated").textContent =
            "Tidak dapat memuat data pembaruan.";
    }
}

function formatTanggalIndonesia(date) {
    const bulan = [
        "Januari", "Februari", "Maret", "April", "Mei", "Juni",
        "Juli", "Agustus", "September", "Oktober", "November", "Desember"
    ];
    return `${date.getDate()} ${bulan[date.getMonth()]} ${date.getFullYear()} ${
        date.getHours().toString().padStart(2, '0')
    }:${date.getMinutes().toString().padStart(2, '0')}`;
}

function animateNumber(finalValue, duration = 800, callback) {
    let start = 0;
    const startTime = performance.now();

    function update(now) {
        let progress = Math.min((now - startTime) / duration, 1);
        progress = 1 - Math.pow(1 - progress, 3);
        const current = start + (finalValue - start) * progress;

        callback(current);

        if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
}

loadLastCommit();
document.getElementById('calcBtn').addEventListener('click', calculateChance);

