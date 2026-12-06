const characters = [
    {
        name: "Onbendalyn (Ben) Starlily",
        image: "campaign images/Ben.png",
        characterClass: "Fighter, Eldritch Knight",
        background: "Khebiil, Elven Wilds",
        race: "High Elf",
        status:"Active",
        blurb: "He's risen to prominence, and then threw it all away- thrice. And yet he remains. A new addition to the party, joining at end of chapter 2- Party ideas guy."
    },
    {
        name: "Billy Brookle",
        image: "campaign images/Billy.jpg",
        characterClass: "Cleric, Life Domain",
        background: "Flowerfell",
        race: "Halfling",
        status:"Active",
        blurb: "The humble Flowerfell village Priest who left the safety of his isolated home for something more. Boy did he find it. A new addition to the party, joining at the beginning of chapter 2- Party prankster"
    },
    {
        name: "Flint",
        image: "campaign images/Flint.png",
        characterClass: "Drake Warden Ranger",
        race: "Firbolg",
        background: "Erlen, Fell Jungle",
        status: "Active",
        blurb: "The aloof outlander- His home needs his help, as do his friends and his dragon and her pet birds. He's the companion of the first real dragon seen in Triton in thousands of years. Her name is Marshmallow, and she's rapidly grown up from the baby dragon she was when he found her into a young adult white(ish) dragon. Original party member- Second in command."
    },
    {
        name: "Rowan Ereine",
        image: "campaign images/Rowan.png",
        characterClass: "Paladin, Oath of Redemption",
        race: "Human (shifter)",
        background: "Phobos",
        status: "Active",
        blurb: "A Paladin with secrets, insecurities, and a troubled past. Member of the Order of the Triad, and husband to Elsie Whitmere. He's long sought for a cause he could sacrifice himself for, but now he's found something worth living for and that makes all the difference. Joined party midway through Chapter 1. Party Philosopher."
    },
    {
        name: "Petweylin Drand",
        image: "campaign images/Petweylin.png",
        characterClass: "Bladesinger Wizard",
        background: "Merrimeade, Hermiberry Region",
        race: "Human (ex-half-elf)",
        status:"Active",
        blurb: "A small town kid, son of a single mother, and graduate of the Elhana Academy for Young Adventurers. Revelations regarding his bloodlines have helped propel him to a path more ambitious than he ever would have considered- and into a role as a central figure in the fight for Triton. Original party member. Party Leader"
    },
    {
        name: "Krast Vlodeni",
        image: "campaign images/Krast.jpg",
        characterClass: "Warlock, Pact of the Fathomless/ Druid, Circle of Stars",
        background: "Lizardfolk Tribe, Southern Marshes",
        race: "Lizardfolk",
        status:"Active",
        blurb: "at 16 he made a deal for the sake of his village with a powerful entity, and has spent the time since as a double agent, working a way to save the world and his village. Master of Illusion and Disguise. Original party member. Party loner."
    },
    {
        name: "Linette Marsh",
        image: "campaign images/Linette.png",
        characterClass: "Barbarian (NPC)",
        background: "Merrimeade, Hermiberry Region",
        race: "Human",
        status:"Active (NPC)",
        blurb: "Petweylin's childhood once estranged best friend and daughter of the Earl of Merrimeade, Linette ran away from home to escape the expectations and restictions placed on her in the village in order to be an adventurer, a decision that would have tragic consequences in the eventual death of her boyfriend Marcus Redtree. After meeting up with the party, she's slowly worked to find her own identity. Newest addition to the party- joined midway through chapter 2. Party hot head."
    },
    {
        name: "Ander Keenfoot (Holgi)",
        image: "campaign images/Ander.png",
        characterClass: "Rogue/Monk",
        background: "North Ward, Waterdeep",
        race: "Half-orc",
        status:"KIA-?",
        blurb:"Neglected son of celebrity entertainer Nina Moonflower, Ander found himself often getting into trouble on the streets of Waterdeep depsite his heart of gold. Worked as a librarian in a small private library called the Book Nook, Ander ended up diving into a wider world of conspiracy and adventure after meeting the rest of Fate's Dawn. The road was not easy for him, and he ended up dying in the party's assault on Castle Ravenloft during the Barovian War. He sacrificed himself for his friends. Recent reports indicate that he has since been spotted - somehow alive - fighting alongside the orcish armies in the Kendrick Mountains. Original party member- the heart of the party"
    },
    {
        name: "Farmer Nate",
        image: "campaign images/Farmer Nate.jpg",
        characterClass: "Druid",
        background: "Bren Grove",
        race: "Harengon",
        status:"Inactive",
        blurb: "An enigmatic narcoleptic harengon farmer who traveled across the continent in search for his brother, Farmer Nate joined the party and helped out for a while until uncovering new clues regarding his brother's whereabouts, at which point he departed on good terms from Fate's Dawn to track him down. Original party member. The party agent of chaos."
    },
];

const track = document.getElementById("party-track");
const previous = document.getElementById("party-prev");
const next = document.getElementById("party-next");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let activeIndex = -1;

const portraits = characters.map((character, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "party-portrait";
    button.setAttribute("aria-label", `Show ${character.name}`);

    const image = document.createElement("img");
    image.src = character.image;
    image.alt = "";
    button.append(image);

    button.addEventListener("click", () => centerPortrait(index));
    track.append(button);
    return button;
});

function centerPortrait(index) {
    if (index < 0 || index >= portraits.length) return;

    const frame = track.getBoundingClientRect();
    const portrait = portraits[index].getBoundingClientRect();
    const distance = portrait.left + portrait.width / 2
                   - (frame.left + frame.width / 2);

    track.scrollBy({
        left: distance,
        behavior: reduceMotion.matches ? "instant" : "smooth"
    });
}

function showProfile(index) {
    if (index === activeIndex) return;

    activeIndex = index;
    const character = characters[index];

    portraits.forEach((portrait, i) => {
        portrait.setAttribute("aria-current", String(i === index));
    });

    document.getElementById("character-name").textContent = character.name;
    document.getElementById("character-class").textContent = character.characterClass;
    document.getElementById("character-background").textContent = character.background;
    document.getElementById("character-race").textContent = character.race;
    document.getElementById("character-status").textContent = character.status
    document.getElementById("character-blurb").textContent = character.blurb;

    previous.disabled = index === 0;
    next.disabled = index === portraits.length - 1;
}

function updateFromScroll() {
    const frame = track.getBoundingClientRect();
    const center = frame.left + frame.width / 2;
    let nearest = 0;
    let shortestDistance = Infinity;

    portraits.forEach((portrait, index) => {
        const box = portrait.getBoundingClientRect();
        const distance = Math.abs(box.left + box.width / 2 - center);

        if (distance < shortestDistance) {
            shortestDistance = distance;
            nearest = index;
        }
    });

    showProfile(nearest);
}

previous.addEventListener("click", () => centerPortrait(activeIndex - 1));
next.addEventListener("click", () => centerPortrait(activeIndex + 1));
track.addEventListener("scroll", updateFromScroll, { passive: true });

track.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        centerPortrait(activeIndex + (event.key === "ArrowRight" ? 1 : -1));
    }
});

// Start on the second portrait so a party member is visible on both sides.
const startingIndex = Math.min(1, characters.length - 1);
showProfile(startingIndex);
const startingBox = portraits[startingIndex].getBoundingClientRect();
const trackBox = track.getBoundingClientRect();
track.scrollLeft += startingBox.left + startingBox.width / 2
                  - (trackBox.left + trackBox.width / 2);