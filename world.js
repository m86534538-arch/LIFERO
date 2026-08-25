```javascript
/* =========================================================
   LIFORA OPEN WORLD
   World / Roads / Cities / Buildings / Locations
========================================================= */

const WORLD_SETTINGS = {

    worldSize: 1000,

    maximumBuildings: 150,

    maximumTrees: 300,

    maximumNPCs: 100,

    maximumTraffic: 50

};


/* =========================================================
   WORLD DATA
========================================================= */

const LIFORA_WORLD = {

    name:
        "LIFORA WORLD",

    worldSize:
        WORLD_SETTINGS.worldSize,


    /* =====================================================
       ROADS
    ===================================================== */

    roads: [

        {
            id: "road_main_01",
            x: 0,
            z: 0,
            width: 18,
            length: 1800,
            rotation: 0
        },

        {
            id: "road_main_02",
            x: 0,
            z: 0,
            width: 18,
            length: 1800,
            rotation: Math.PI / 2
        },

        {
            id: "road_city_01",
            x: 250,
            z: 0,
            width: 14,
            length: 800,
            rotation: Math.PI / 2
        },

        {
            id: "road_city_02",
            x: -250,
            z: 0,
            width: 14,
            length: 800,
            rotation: Math.PI / 2
        },

        {
            id: "road_city_03",
            x: 0,
            z: 250,
            width: 14,
            length: 800,
            rotation: 0
        },

        {
            id: "road_city_04",
            x: 0,
            z: -250,
            width: 14,
            length: 800,
            rotation: 0
        }

    ],


    /* =====================================================
       BUILDINGS
    ===================================================== */

    buildings: [

        {
            id: "hospital_01",
            type: "hospital",
            name: "LIFORA General Hospital",
            x: 120,
            z: 100,
            width: 35,
            depth: 45,
            height: 18
        },

        {
            id: "police_01",
            type: "police",
            name: "Central Police Station",
            x: -120,
            z: 100,
            width: 30,
            depth: 35,
            height: 12
        },

        {
            id: "court_01",
            type: "court",
            name: "LIFORA District Court",
            x: -120,
            z: -100,
            width: 45,
            depth: 35,
            height: 14
        },

        {
            id: "bank_01",
            type: "bank",
            name: "LIFORA National Bank",
            x: 120,
            z: -100,
            width: 30,
            depth: 30,
            height: 16
        },

        {
            id: "government_01",
            type: "government",
            name: "Government Office",
            x: 0,
            z: 170,
            width: 40,
            depth: 30,
            height: 15
        },

        {
            id: "college_01",
            type: "college",
            name: "LIFORA College",
            x: 300,
            z: 180,
            width: 55,
            depth: 45,
            height: 12
        },

        {
            id: "university_01",
            type: "university",
            name: "LIFORA University",
            x: 400,
            z: 250,
            width: 70,
            depth: 55,
            height: 16
        },

        {
            id: "bus_station_01",
            type: "bus_station",
            name: "Central Bus Station",
            x: -300,
            z: 220,
            width: 60,
            depth: 35,
            height: 10
        },

        {
            id: "airport_01",
            type: "airport",
            name: "LIFORA International Airport",
            x: 650,
            z: 400,
            width: 120,
            depth: 70,
            height: 18
        },

        {
            id: "dealership_01",
            type: "dealership",
            name: "LIFORA Motors",
            x: 300,
            z: -220,
            width: 55,
            depth: 35,
            height: 10
        }

    ],


    /* =====================================================
       SHOPS
    ===================================================== */

    shops: [

        {
            id: "shop_01",
            type: "supermarket",
            name: "LIFORA Supermarket",
            x: 80,
            z: 320
        },

        {
            id: "shop_02",
            type: "restaurant",
            name: "Ocean Restaurant",
            x: -80,
            z: 320
        },

        {
            id: "shop_03",
            type: "electronics",
            name: "Tech World",
            x: 250,
            z: -320
        },

        {
            id: "shop_04",
            type: "clothing",
            name: "LIFORA Fashion",
            x: -250,
            z: -320
        },

        {
            id: "shop_05",
            type: "pharmacy",
            name: "City Pharmacy",
            x: 180,
            z: 380
        }

    ],


    /* =====================================================
       HOUSES
    ===================================================== */

    houses: [

        {
            id: "house_01",
            name: "Small House",
            x: 500,
            z: -100,
            price: 75000
        },

        {
            id: "house_02",
            name: "Family House",
            x: 600,
            z: -150,
            price: 150000
        },

        {
            id: "house_03",
            name: "Modern Villa",
            x: 700,
            z: -200,
            price: 500000
        },

        {
            id: "house_04",
            name: "Luxury Villa",
            x: 800,
            z: -300,
            price: 1000000
        }

    ],


    /* =====================================================
       SPECIAL LOCATIONS
    ===================================================== */

    locations: [

        {
            id: "school",
            name: "LIFORA School",
            x: -400,
            z: 400
        },

        {
            id: "stadium",
            name: "LIFORA Stadium",
            x: -500,
            z: 200
        },

        {
            id: "beach",
            name: "LIFORA Beach",
            x: 500,
            z: 600
        },

        {
            id: "harbor",
            name: "LIFORA Harbor",
            x: 700,
            z: 650
        },

        {
            id: "fire_station",
            name: "Fire & Rescue Station",
            x: -300,
            z: -450
        }

    ]

};


/* =========================================================
   GET BUILDING
========================================================= */

function getBuilding(
    id
) {

    return LIFORA_WORLD.buildings.find(

        building =>
            building.id === id

    ) || null;

}


/* =========================================================
   GET HOUSE
========================================================= */

function getHouse(
    id
) {

    return LIFORA_WORLD.houses.find(

        house =>
            house.id === id

    ) || null;

}


/* =========================================================
   GET LOCATION
========================================================= */

function getLocation(
    id
) {

    return LIFORA_WORLD.locations.find(

        location =>
            location.id === id

    ) || null;

}


/* =========================================================
   GET SHOP
========================================================= */

function getShop(
    id
) {

    return LIFORA_WORLD.shops.find(

        shop =>
            shop.id === id

    ) || null;

}


/* =========================================================
   DISTANCE
========================================================= */

function distanceBetween(
    x1,
    z1,
    x2,
    z2
) {

    const dx =
        x2 - x1;

    const dz =
        z2 - z1;

    return Math.sqrt(

        dx * dx +
        dz * dz

    );

}


/* =========================================================
   FIND NEAREST LOCATION
========================================================= */

function findNearestLocation(
    x,
    z
) {

    let nearest =
        null;

    let nearestDistance =
        Infinity;


    LIFORA_WORLD.locations.forEach(

        location => {

            const distance =
                distanceBetween(

                    x,
                    z,

                    location.x,
                    location.z

                );


            if (
                distance <
                nearestDistance
            ) {

                nearestDistance =
                    distance;

                nearest =
                    location;

            }

        }

    );


    return nearest;

}


/* =========================================================
   WORLD BOUNDARY
========================================================= */

function isInsideWorld(
    x,
    z
) {

    const limit =
        LIFORA_WORLD.worldSize;


    return (

        x >= -limit &&
        x <= limit &&
        z >= -limit &&
        z <= limit

    );

}


/* =========================================================
   EXPORT
========================================================= */

export {

    WORLD_SETTINGS,

    LIFORA_WORLD,

    getBuilding,

    getHouse,

    getLocation,

    getShop,

    distanceBetween,

    findNearestLocation,

    isInsideWorld

};
```

