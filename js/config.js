const CONFIG = {
  // CHANGE BACKGROUND MUSIC HERE
  music: { src: "assets/audio/background.m4a", volume: 0.25 },
  signature: "Made especially for Elisa.", // bisa diganti tanda tangan kamu
  // ADD ELISA'S PHOTOS HERE (orientation: portrait / landscape)
  gallery: [
    "Some things are beautiful without even trying.", "Just being yourself is enough.",
    "Little moments, beautiful memories.", "The kind of beauty that feels effortless.",
    "A moment worth keeping.", "The little things matter.",
    "Not every beautiful thing needs an explanation.", "Simply, Elisa.",
    "Quietly, completely you.", "A soft kind of ordinary.",
    "One frame, kept.", "Still you, in every light."
  ].map((caption, i) => ({ src: `assets/images/elisa-${String(i + 1).padStart(2, "0")}.jpg`, caption, orientation: "portrait" })),
  // EDIT PERSONAL MESSAGES HERE
  cards: [
    ["About you", "aku ngga tahu apakah kamu sadar atau ngga, tapi setiap orang punya sesuatu yang bikin dirinya berbeda. dan menurutku, kamu juga punya itu. kamu ngga harus jadi siapa-siapa selain diri kamu sendiri untuk bisa dihargai."],
    ["A little reminder", "kamu ngga harus selalu terlihat baik-baik aja. ngga harus selalu kuat, selalu ceria, atau selalu punya jawaban buat semuanya. it's okay to take a break. sometimes, being yourself is already more than enough."],
    ["Just because", "website ini ngga dibuat karena ada hari spesial. aku cuma pengen bikin sesuatu yang berbeda buat kamu. sesuatu yang bisa kamu buka kapan aja, lihat pelan-pelan, dan semoga bisa bikin kamu senyum sedikit."],
    ["On ordinary days", "semoga hari-hari biasa kamu tetap punya hal kecil yang bikin kamu bahagia. entah itu lagu yang kamu suka, makanan enak, obrolan random, atau waktu istirahat yang akhirnya kamu punya."],
    ["No special reason", "kadang sesuatu ngga perlu alasan besar untuk dibuat. kayak website ini. aku cuma pengen ngasih kamu sesuatu yang berbeda. that's all. just a little something, made for you."]
  ],
  letter: `hey, Elisa.

aku cuma pengen bilang kalau website ini dibuat tanpa alasan yang ribet. ngga ada hari spesial, ngga ada perayaan, dan ngga ada maksud buat bikin semuanya jadi terlalu serius.

aku cuma kepikiran, gimana kalau aku bikin sesuatu yang berbeda buat kamu?

jadi ya, here it is.

mungkin ini cuma kumpulan foto, tulisan, dan sedikit animasi. tapi aku harap pas kamu buka website ini, kamu bisa ngerasain kalau ada seseorang yang sengaja meluangkan waktunya buat bikin sesuatu khusus untuk kamu.

ngga perlu kasih respons yang gimana-gimana. ngga perlu merasa harus membalas apa pun.

just enjoy this little experience.

semoga kamu suka, Elisa.`,
  ending: `ngga ada alasan besar di balik website ini.

aku cuma pengen bikin sesuatu yang berbeda, sesuatu yang mungkin bisa jadi bagian kecil dari hari kamu.

jadi, kalau suatu hari kamu lagi capek, lagi bosan, atau cuma pengen lihat sesuatu yang bikin kamu sedikit tersenyum, kamu bisa mampir lagi ke sini.

no expectations, no special occasion.

just a little something, made for you.`,
  stars: ["Don't forget to be kind to yourself.", "You deserve good things too.", "Take your time. There's no rush.", "Semoga hari ini lebih ringan dari kemarin.", "Istirahat juga bagian dari perjalanan.", "It's okay not to have everything figured out.", "Semoga selalu ada hal kecil yang bikin kamu bahagia.", "Even ordinary days can be beautiful.", "Kamu ngga harus sempurna.", "Keep being you."],
  picks: {
    "Something calming": ["Tarik napas pelan-pelan. Kamu ngga harus menyelesaikan semuanya hari ini.", "It's okay to slow down.", "Semoga pikiran kamu bisa istirahat sebentar.", "Pelan-pelan aja, kamu ngga sedang berlomba dengan siapa pun."],
    "Something encouraging": ["Aku harap kamu selalu nemu alasan buat terus jalan, bahkan di hari yang ngga mudah.", "You are allowed to start again.", "Semoga hal-hal baik datang di waktu yang tepat.", "Jangan lupa menghargai sejauh apa kamu sudah berjalan."],
    "Something unexpected": ["Random reminder: jangan lupa minum air, hahaha.", "Semoga hari ini kamu ketemu makanan yang enak.", "Plot twist: ternyata hari biasa pun bisa jadi hari yang menyenangkan.", "Maybe today has something good waiting for you."]
  },
  smiles: ["somewhere right now, there's probably a cat sleeping without worrying about anything. be more like that cat, hahaha.", "kamu berhasil sampai sejauh ini, termasuk berhasil buka website yang animasinya lumayan banyak ini.", "semoga nanti pas lapar, makanan yang kamu pengen ternyata ada.", "hari ini mungkin biasa aja, tapi setidaknya kamu punya website random yang dibuat khusus buat kamu."]
};
