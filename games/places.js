// Maps that come built in to Place Map. To add a real place, add another entry here.
// Every level is 1000 wide; h is its height on the same scale. m = how many metres wide the place really is.
// rooms: [name, x, y, width, height, colour 0-5]   pins: [kind, x, y, name]   kinds: stairs, lift, exit, wc, spot
window.DREX_PLACES = [
  { id: "sample-mall", name: "Sample Mall", m: 90, levels: [
    { name: "G", h: 640, rooms: [["Supermarket", 30, 30, 330, 230, 2], ["Café", 380, 30, 150, 130, 1], ["Bakery", 550, 30, 150, 130, 1], ["Pharmacy", 720, 30, 250, 170, 3], ["Phones", 30, 400, 200, 210, 4], ["Shoes", 250, 460, 190, 150, 0], ["Sports", 560, 460, 200, 150, 4], ["Bank", 780, 400, 190, 210, 5]], pins: [["exit", 500, 615, "Main door"], ["exit", 985, 300, "Car park"], ["stairs", 470, 300, "Escalator"], ["lift", 610, 300, "Lift"], ["wc", 330, 350, "Toilets"]] },
    { name: "1", h: 640, rooms: [["Clothes", 30, 30, 300, 210, 0], ["Books", 350, 30, 200, 150, 5], ["Toys", 570, 30, 180, 150, 1], ["Games", 770, 30, 200, 210, 4], ["Salon", 30, 420, 230, 190, 3], ["Home", 280, 470, 300, 140, 2], ["Gym", 720, 400, 250, 210, 0]], pins: [["stairs", 470, 300, "Escalator"], ["lift", 610, 300, "Lift"], ["wc", 330, 350, "Toilets"]] },
    { name: "2", h: 640, rooms: [["Cinema", 30, 30, 430, 230, 4], ["Arcade", 480, 30, 220, 180, 0], ["Bowling", 720, 30, 250, 300, 3], ["Food court", 30, 400, 560, 210, 1], ["Noodles", 720, 420, 250, 190, 2]], pins: [["stairs", 470, 300, "Escalator"], ["lift", 610, 300, "Lift"], ["wc", 660, 500, "Toilets"]] },
  ] },
];
