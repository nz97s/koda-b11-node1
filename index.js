const fs = require("node:fs")
const path = require("node:path")

const nameMusic = ["Dua Lipa - Traning Season.mp3",
    "Dua Lipa - Nedw Rules.mp3",
    "Dua Lipa - IDGAF.mp3",
    "Dua Lipa - Scared to Be Lonely.mp3",
    "Dua Lipa - One Kiss.mp3",
    "Griffin - Body Back.mp3",
    "Griffin - No Body Compares to You.mp3",
    "Griffin - Tie Me Down.mp3",
    "Griffin - Just For a Moment.mp3",
    "Griffin - All You Need To Know.mp3",
    "A7X - Danger Line .mp3",
    "A7X - Gunslinger.mp3",
    "A7X - Nightmare.mp3",
    "A7X - Bat Country.mp3",
    "A7X - Beast and The Harlot.mp3",
]

async function generateFile() {
    for (let x = 0; x < nameMusic.length; x++) {
    fs.writeFile(nameMusic[x],nameMusic[x],function(error) {
        return error
    })
}
}

generateFile().catch(console.error())