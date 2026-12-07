const fs = require("node:fs")

const nameMusicNested = [{    
    artist : "Dua Lipa",
    songs : ["Traning Season.mp3","Nedw Rules.mp3","IDGAF.mp3","Scared to Be Lonely.mp3","One Kiss.mp3"]
},
    {
        artist : "Griffin",
        songs : ["Body Back.mp3","No Body Compares to You.mp3","Tie Me Down.mp3","Just For a Moment.mp3","All You Need To Know.mp3"]

    },
    {
        artist : "A7X",
        songs : ["Danger Line .mp3","Gunslinger.mp3","Nightmare.mp3","Bat Country.mp3","Beast and The Harlot.mp3"]
    }
]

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
function generateFileN() {
    for (let x = 0; x < nameMusicNested.length; x++) {
        nameMusicNested[x].songs.forEach(nameSong => {
            fs.writeFile((`${nameMusicNested[x].artist} - ${nameSong}`),"",function(error) {
                if (error == null) {
                    console.log("File successfully created!!!!")
                } else {
                    console.log("Creating file unsuccesfull!!!!")
                }
            })
        })
    }
}
function generateFile() {
    nameMusic.forEach(nameSong => {
            fs.writeFile(nameSong,nameSong,function(error) {
            if (error == null) {
                console.log("File successfully created!!!!")
            } else {
                console.log("Creating file unsuccesfull!!!!")
            }
        })
    })
}

generateFile()
generateFileN()