````javascript
/* =========================================================
   LIFORA VEHICLE DATABASE
   Original fictional vehicle data
========================================================= */

const VEHICLE_DATABASE = ```javascript
/* =========================================================
   LIFORA CHARACTER SYSTEM
   Player / Family / Money / Health / Energy / Identity
========================================================= */


/* =========================================================
   DEFAULT CHARACTER
========================================================= */

const DEFAULT_CHARACTER = {

    id:
        "LIFORA-" +
        Math.random()
            .toString(36)
            .substring(2, 10)
            .toUpperCase(),

    name:
        "Player",

    age:
        18,

    gender:
        "unknown",

    nationality:
        "LIFORA",

    money:
        5000,

    bankMoney:
        0,

    health:
        100,

    energy:
        100,

    hunger:
        100,

    happiness:
        100,

    wantedLevel:
        0,

    gameDay:
        1,

    gameMonth:
        1,

    gameYear:
        1,

    job:
        "Unemployed",

    education:
        "School",

    drivingLicense:
        false,

    passport:
        false,

    house:
        null,

    vehicle:
        null,

    phoneNumber:
        "",

    emergencyNumber:
        "",

    /* =====================================================
       FAMILY
    ===================================================== */

    family: {

        mother: {
            name:
                "Mother",

            phone:
                "",

            alive:
                true
        },

        father: {
            name:
                "Father",

            phone:
                "",

            alive:
                true
        },

        sister: {
            name:
                "Sister",

            phone:
                "",

            alive:
                true
        },

        brother: {
            name:
                "Brother",

            phone:
                "",

            alive:
                true
        }

    },

    /* =====================================================
       INVENTORY
    ===================================================== */

    inventory: {

        food: [],

        clothes: [],

        medicine: [],

        electronics: [],

        documents: [],

        tools: [],

        keys: []

    },

    /* =====================================================
       SKILLS
    ===================================================== */

    skills: {

        driving:
            0,

        cooking:
            0,

        business:
            0,

        computer:
            0,

        education:
            0,

        fitness:
            0,

        communication:
            0

    },

    /* =====================================================
       JOB DATA
    ===================================================== */

    jobData: {

        company:
            null,

        salary:
            0,

        working:
            false,

        hoursWorked:
            0

    },

    /* =====================================================
       GAME STATISTICS
    ===================================================== */

    statistics: {

        distanceTravelled:
            0,

        vehiclesOwned:
            0,

        housesOwned:
            0,

        missionsCompleted:
            0,

        jobsCompleted:
            0,

        moneyEarned:
            0,

        moneySpent:
            0,

        arrests:
            0,

        hospitalVisits:
            0

    }

};


/* =========================================================
   STORAGE KEY
========================================================= */

const STORAGE_KEY =
    "LIFORA_CHARACTER_DATA";


/* =========================================================
   DEEP CLONE
========================================================= */

function cloneDefaultCharacter() {

    return JSON.parse(
        JSON.stringify(
            DEFAULT_CHARACTER
        )
    );

}


/* =========================================================
   LOAD CHARACTER
========================================================= */

function loadCharacter() {

    try {

        const saved =
            localStorage.getItem(
                STORAGE_KEY
            );


        if (!saved) {

            const character =
                cloneDefaultCharacter();


            saveCharacter(
                character
            );


            return character;

        }


        const parsed =
            JSON.parse(
                saved
            );


        const character =
            mergeObjects(

                cloneDefaultCharacter(),

                parsed

            );


        return character;

    } catch (error) {

        console.error(
            "LIFORA character loading failed:",
            error
        );


        return cloneDefaultCharacter();

    }

}


/* =========================================================
   SAVE CHARACTER
========================================================= */

function saveCharacter(
    character
) {

    try {

        localStorage.setItem(

            STORAGE_KEY,

            JSON.stringify(
                character
            )

        );

    } catch (error) {

        console.error(
            "LIFORA save failed:",
            error
        );

    }

}


/* =========================================================
   MERGE OBJECTS
========================================================= */

function mergeObjects(
    original,
    update
) {

    for (
        const key in update
    ) {

        if (
            update[key] &&
            typeof update[key] ===
                "object" &&
            !Array.isArray(
                update[key]
            )
        ) {

            original[key] =
                mergeObjects(

                    original[key] ||
                    {},

                    update[key]

                );

        } else {

            original[key] =
                update[key];

        }

    }


    return original;

}


/* =========================================================
   SET NAME
========================================================= */

function setCharacterName(
    character,
    name
) {

    const cleanName =
        String(name)
            .trim()
            .substring(0, 40);


    if (!cleanName) {

        return false;

    }


    character.name =
        cleanName;


    saveCharacter(
        character
    );


    return true;

}


/* =========================================================
   MONEY
========================================================= */

function addMoney(
    character,
    amount
) {

    amount =
        Number(amount);


    if (
        !Number.isFinite(
            amount
        )
    ) {

        return false;

    }


    character.money +=
        amount;


    if (
        amount > 0
    ) {

        character.statistics
            .moneyEarned +=
            amount;

    }


    saveCharacter(
        character
    );


    return true;

}


/* =========================================================
   REMOVE MONEY
========================================================= */

function removeMoney(
    character,
    amount
) {

    amount =
        Number(amount);


    if (
        !Number.isFinite(
            amount
        ) ||
        amount <= 0
    ) {

        return false;

    }


    if (
        character.money <
        amount
    ) {

        return false;

    }


    character.money -=
        amount;


    character.statistics
        .moneySpent +=
        amount;


    saveCharacter(
        character
    );


    return true;

}


/* =========================================================
   BANK DEPOSIT
========================================================= */

function depositMoney(
    character,
    amount
) {

    amount =
        Number(amount);


    if (
        amount <= 0 ||
        character.money <
        amount
    ) {

        return false;

    }


    character.money -=
        amount;


    character.bankMoney +=
        amount;


    saveCharacter(
        character
    );


    return true;

}


/* =========================================================
   BANK WITHDRAW
========================================================= */

function withdrawMoney(
    character,
    amount
) {

    amount =
        Number(amount);


    if (
        amount <= 0 ||
        character.bankMoney <
        amount
    ) {

        return false;

    }


    character.bankMoney -=
        amount;


    character.money +=
        amount;


    saveCharacter(
        character
    );


    return true;

}


/* =========================================================
   HEALTH
========================================================= */

function changeHealth(
    character,
    amount
) {

    character.health +=
        Number(amount);


    character.health =
        Math.max(

            0,

            Math.min(
                100,
                character.health
            )

        );


    saveCharacter(
        character
    );


    return character.health;

}


/* =========================================================
   ENERGY
========================================================= */

function changeEnergy(
    character,
    amount
) {

    character.energy +=
        Number(amount);


    character.energy =
        Math.max(

            0,

            Math.min(
                100,
                character.energy
            )

        );


    saveCharacter(
        character
    );


    return character.energy;

}


/* =========================================================
   HUNGER
========================================================= */

function changeHunger(
    character,
    amount
) {

    character.hunger +=
        Number(amount);


    character.hunger =
        Math.max(

            0,

            Math.min(
                100,
                character.hunger
            )

        );


    saveCharacter(
        character
    );


    return character.hunger;

}


/* =========================================================
   HAPPINESS
========================================================= */

function changeHappiness(
    character,
    amount
) {

    character.happiness +=
        Number(amount);


    character.happiness =
        Math.max(

            0,

            Math.min(
                100,
                character.happiness
            )

        );


    saveCharacter(
        character
    );


    return character.happiness;

}


/* =========================================================
   WANTED LEVEL
========================================================= */

function setWantedLevel(
    character,
    level
) {

    level =
        Number(level);


    character.wantedLevel =
        Math.max(

            0,

            Math.min(
                5,
                Math.floor(level)
            )

        );


    saveCharacter(
        character
    );


    return character.wantedLevel;

}


/* =========================================================
   INCREASE WANTED
========================================================= */

function increaseWanted(
    character,
    amount = 1
) {

    return setWantedLevel(

        character,

        character.wantedLevel +
        amount

    );

}


/* =========================================================
   DECREASE WANTED
========================================================= */

function decreaseWanted(
    character,
    amount = 1
) {

    return setWantedLevel(

        character,

        character.wantedLevel -
        amount

    );

}


/* =========================================================
   ADD INVENTORY ITEM
========================================================= */

function addInventoryItem(
    character,
    category,
    item
) {

    if (
        !character.inventory[
            category
        ]
    ) {

        return false;

    }


    character.inventory[
        category
    ].push(
        item
    );


    saveCharacter(
        character
    );


    return true;

}


/* =========================================================
   REMOVE INVENTORY ITEM
========================================================= */

function removeInventoryItem(
    character,
    category,
    item
) {

    if (
        !character.inventory[
            category
        ]
    ) {

        return false;

    }


    const index =
        character.inventory[
            category
        ].indexOf(
            item
        );


    if (
        index === -1
    ) {

        return false;

    }


    character.inventory[
        category
    ].splice(
        index,
        1
    );


    saveCharacter(
        character
    );


    return true;

}


/* =========================================================
   BUY HOUSE
========================================================= */

function buyHouse(
    character,
    house
) {

    if (!house) {

        return false;

    }


    if (
        character.house
    ) {

        return false;

    }


    if (
        !removeMoney(
            character,
            house.price
        )
    ) {

        return false;

    }


    character.house = {

        id:
            house.id,

        name:
            house.name,

        price:
            house.price

    };


    character.statistics
        .housesOwned++;


    saveCharacter(
        character
    );


    return true;

}


/* =========================================================
   BUY VEHICLE
========================================================= */

function buyVehicle(
    character,
    vehicle
) {

    if (!vehicle) {

        return false;

    }


    if (
        !removeMoney(
            character,
            vehicle.price
        )
    ) {

        return false;

    }


    character.vehicle = {

        id:
            vehicle.id,

        name:
            vehicle.name,

        price:
            vehicle.price

    };


    character.statistics
        .vehiclesOwned++;


    saveCharacter(
        character
    );


    return true;

}


/* =========================================================
   LICENSE
========================================================= */

function giveDrivingLicense(
    character
) {

    character.drivingLicense =
        true;


    saveCharacter(
        character
    );


    return true;

}


/* =========================================================
   PASSPORT
========================================================= */

function givePassport(
    character
) {

    character.passport =
        true;


    saveCharacter(
        character
    );


    return true;

}


/* =========================================================
   JOB
========================================================= */

function setJob(
    character,
    jobName,
    salary
) {

    character.job =
        jobName;


    character.jobData.company =
        jobName;


    character.jobData.salary =
        Number(salary) || 0;


    saveCharacter(
        character
    );


    return true;

}


/* =========================================================
   AGE
========================================================= */

function increaseAge(
    character
) {

    character.age++;


    saveCharacter(
        character
    );


    return character.age;

}


/* =========================================================
   NEW GAME
========================================================= */

function resetCharacter() {

    const character =
        cloneDefaultCharacter();


    saveCharacter(
        character
    );


    return character;

}


/* =========================================================
   EXPORT
========================================================= */

export {

    DEFAULT_CHARACTER,

    loadCharacter,

    saveCharacter,

    resetCharacter,

    setCharacterName,

    addMoney,

    removeMoney,

    depositMoney,

    withdrawMoney,

    changeHealth,

    changeEnergy,

    changeHunger,

    changeHappiness,

    setWantedLevel,

    increaseWanted,

    decreaseWanted,

    addInventoryItem,

    removeInventoryItem,

    buyHouse,

    buyVehicle,

    giveDrivingLicense,

    givePassport,

    setJob,

    increaseAge

};
```

```javascript
/* =========================================================
   LIFORA CHARACTER SYSTEM
   Player / Family / Money / Health / Energy / Identity
========================================================= */


/* =========================================================
   DEFAULT CHARACTER
========================================================= */

const DEFAULT_CHARACTER = {

    id:
        "LIFORA-" +
        Math.random()
            .toString(36)
            .substring(2, 10)
            .toUpperCase(),

    name:
        "Player",

    age:
        18,

    gender:
        "unknown",

    nationality:
        "LIFORA",

    money:
        5000,

    bankMoney:
        0,

    health:
        100,

    energy:
        100,

    hunger:
        100,

    happiness:
        100,

    wantedLevel:
        0,

    gameDay:
        1,

    gameMonth:
        1,

    gameYear:
        1,

    job:
        "Unemployed",

    education:
        "School",

    drivingLicense:
        false,

    passport:
        false,

    house:
        null,

    vehicle:
        null,

    phoneNumber:
        "",

    emergencyNumber:
        "",

    /* =====================================================
       FAMILY
    ===================================================== */

    family: {

        mother: {
            name:
                "Mother",

            phone:
                "",

            alive:
                true
        },

        father: {
            name:
                "Father",

            phone:
                "",

            alive:
                true
        },

        sister: {
            name:
                "Sister",

            phone:
                "",

            alive:
                true
        },

        brother: {
            name:
                "Brother",

            phone:
                "",

            alive:
                true
        }

    },

    /* =====================================================
       INVENTORY
    ===================================================== */

    inventory: {

        food: [],

        clothes: [],

        medicine: [],

        electronics: [],

        documents: [],

        tools: [],

        keys: []

    },

    /* =====================================================
       SKILLS
    ===================================================== */

    skills: {

        driving:
            0,

        cooking:
            0,

        business:
            0,

        computer:
            0,

        education:
            0,

        fitness:
            0,

        communication:
            0

    },

    /* =====================================================
       JOB DATA
    ===================================================== */

    jobData: {

        company:
            null,

        salary:
            0,

        working:
            false,

        hoursWorked:
            0

    },

    /* =====================================================
       GAME STATISTICS
    ===================================================== */

    statistics: {

        distanceTravelled:
            0,

        vehiclesOwned:
            0,

        housesOwned:
            0,

        missionsCompleted:
            0,

        jobsCompleted:
            0,

        moneyEarned:
            0,

        moneySpent:
            0,

        arrests:
            0,

        hospitalVisits:
            0

    }

};


/* =========================================================
   STORAGE KEY
========================================================= */

const STORAGE_KEY =
    "LIFORA_CHARACTER_DATA";


/* =========================================================
   DEEP CLONE
========================================================= */

function cloneDefaultCharacter() {

    return JSON.parse(
        JSON.stringify(
            DEFAULT_CHARACTER
        )
    );

}


/* =========================================================
   LOAD CHARACTER
========================================================= */

function loadCharacter() {

    try {

        const saved =
            localStorage.getItem(
                STORAGE_KEY
            );


        if (!saved) {

            const character =
                cloneDefaultCharacter();


            saveCharacter(
                character
            );


            return character;

        }


        const parsed =
            JSON.parse(
                saved
            );


        const character =
            mergeObjects(

                cloneDefaultCharacter(),

                parsed

            );


        return character;

    } catch (error) {

        console.error(
            "LIFORA character loading failed:",
            error
        );


        return cloneDefaultCharacter();

    }

}


/* =========================================================
   SAVE CHARACTER
========================================================= */

function saveCharacter(
    character
) {

    try {

        localStorage.setItem(

            STORAGE_KEY,

            JSON.stringify(
                character
            )

        );

    } catch (error) {

        console.error(
            "LIFORA save failed:",
            error
        );

    }

}


/* =========================================================
   MERGE OBJECTS
========================================================= */

function mergeObjects(
    original,
    update
) {

    for (
        const key in update
    ) {

        if (
            update[key] &&
            typeof update[key] ===
                "object" &&
            !Array.isArray(
                update[key]
            )
        ) {

            original[key] =
                mergeObjects(

                    original[key] ||
                    {},

                    update[key]

                );

        } else {

            original[key] =
                update[key];

        }

    }


    return original;

}


/* =========================================================
   SET NAME
========================================================= */

function setCharacterName(
    character,
    name
) {

    const cleanName =
        String(name)
            .trim()
            .substring(0, 40);


    if (!cleanName) {

        return false;

    }


    character.name =
        cleanName;


    saveCharacter(
        character
    );


    return true;

}


/* =========================================================
   MONEY
========================================================= */

function addMoney(
    character,
    amount
) {

    amount =
        Number(amount);


    if (
        !Number.isFinite(
            amount
        )
    ) {

        return false;

    }


    character.money +=
        amount;


    if (
        amount > 0
    ) {

        character.statistics
            .moneyEarned +=
            amount;

    }


    saveCharacter(
        character
    );


    return true;

}


/* =========================================================
   REMOVE MONEY
========================================================= */

function removeMoney(
    character,
    amount
) {

    amount =
        Number(amount);


    if (
        !Number.isFinite(
            amount
        ) ||
        amount <= 0
    ) {

        return false;

    }


    if (
        character.money <
        amount
    ) {

        return false;

    }


    character.money -=
        amount;


    character.statistics
        .moneySpent +=
        amount;


    saveCharacter(
        character
    );


    return true;

}


/* =========================================================
   BANK DEPOSIT
========================================================= */

function depositMoney(
    character,
    amount
) {

    amount =
        Number(amount);


    if (
        amount <= 0 ||
        character.money <
        amount
    ) {

        return false;

    }


    character.money -=
        amount;


    character.bankMoney +=
        amount;


    saveCharacter(
        character
    );


    return true;

}


/* =========================================================
   BANK WITHDRAW
========================================================= */

function withdrawMoney(
    character,
    amount
) {

    amount =
        Number(amount);


    if (
        amount <= 0 ||
        character.bankMoney <
        amount
    ) {

        return false;

    }


    character.bankMoney -=
        amount;


    character.money +=
        amount;


    saveCharacter(
        character
    );


    return true;

}


/* =========================================================
   HEALTH
========================================================= */

function changeHealth(
    character,
    amount
) {

    character.health +=
        Number(amount);


    character.health =
        Math.max(

            0,

            Math.min(
                100,
                character.health
            )

        );


    saveCharacter(
        character
    );


    return character.health;

}


/* =========================================================
   ENERGY
========================================================= */

function changeEnergy(
    character,
    amount
) {

    character.energy +=
        Number(amount);


    character.energy =
        Math.max(

            0,

            Math.min(
                100,
                character.energy
            )

        );


    saveCharacter(
        character
    );


    return character.energy;

}


/* =========================================================
   HUNGER
========================================================= */

function changeHunger(
    character,
    amount
) {

    character.hunger +=
        Number(amount);


    character.hunger =
        Math.max(

            0,

            Math.min(
                100,
                character.hunger
            )

        );


    saveCharacter(
        character
    );


    return character.hunger;

}


/* =========================================================
   HAPPINESS
========================================================= */

function changeHappiness(
    character,
    amount
) {

    character.happiness +=
        Number(amount);


    character.happiness =
        Math.max(

            0,

            Math.min(
                100,
                character.happiness
            )

        );


    saveCharacter(
        character
    );


    return character.happiness;

}


/* =========================================================
   WANTED LEVEL
========================================================= */

function setWantedLevel(
    character,
    level
) {

    level =
        Number(level);


    character.wantedLevel =
        Math.max(

            0,

            Math.min(
                5,
                Math.floor(level)
            )

        );


    saveCharacter(
        character
    );


    return character.wantedLevel;

}


/* =========================================================
   INCREASE WANTED
========================================================= */

function increaseWanted(
    character,
    amount = 1
) {

    return setWantedLevel(

        character,

        character.wantedLevel +
        amount

    );

}


/* =========================================================
   DECREASE WANTED
========================================================= */

function decreaseWanted(
    character,
    amount = 1
) {

    return setWantedLevel(

        character,

        character.wantedLevel -
        amount

    );

}


/* =========================================================
   ADD INVENTORY ITEM
========================================================= */

function addInventoryItem(
    character,
    category,
    item
) {

    if (
        !character.inventory[
            category
        ]
    ) {

        return false;

    }


    character.inventory[
        category
    ].push(
        item
    );


    saveCharacter(
        character
    );


    return true;

}


/* =========================================================
   REMOVE INVENTORY ITEM
========================================================= */

function removeInventoryItem(
    character,
    category,
    item
) {

    if (
        !character.inventory[
            category
        ]
    ) {

        return false;

    }


    const index =
        character.inventory[
            category
        ].indexOf(
            item
        );


    if (
        index === -1
    ) {

        return false;

    }


    character.inventory[
        category
    ].splice(
        index,
        1
    );


    saveCharacter(
        character
    );


    return true;

}


/* =========================================================
   BUY HOUSE
========================================================= */

function buyHouse(
    character,
    house
) {

    if (!house) {

        return false;

    }


    if (
        character.house
    ) {

        return false;

    }


    if (
        !removeMoney(
            character,
            house.price
        )
    ) {

        return false;

    }


    character.house = {

        id:
            house.id,

        name:
            house.name,

        price:
            house.price

    };


    character.statistics
        .housesOwned++;


    saveCharacter(
        character
    );


    return true;

}


/* =========================================================
   BUY VEHICLE
========================================================= */

function buyVehicle(
    character,
    vehicle
) {

    if (!vehicle) {

        return false;

    }


    if (
        !removeMoney(
            character,
            vehicle.price
        )
    ) {

        return false;

    }


    character.vehicle = {

        id:
            vehicle.id,

        name:
            vehicle.name,

        price:
            vehicle.price

    };


    character.statistics
        .vehiclesOwned++;


    saveCharacter(
        character
    );


    return true;

}


/* =========================================================
   LICENSE
========================================================= */

function giveDrivingLicense(
    character
) {

    character.drivingLicense =
        true;


    saveCharacter(
        character
    );


    return true;

}


/* =========================================================
   PASSPORT
========================================================= */

function givePassport(
    character
) {

    character.passport =
        true;


    saveCharacter(
        character
    );


    return true;

}


/* =========================================================
   JOB
========================================================= */

function setJob(
    character,
    jobName,
    salary
) {

    character.job =
        jobName;


    character.jobData.company =
        jobName;


    character.jobData.salary =
        Number(salary) || 0;


    saveCharacter(
        character
    );


    return true;

}


/* =========================================================
   AGE
========================================================= */

function increaseAge(
    character
) {

    character.age++;


    saveCharacter(
        character
    );


    return character.age;

}


/* =========================================================
   NEW GAME
========================================================= */

function resetCharacter() {

    const character =
        cloneDefaultCharacter();


    saveCharacter(
        character
    );


    return character;

}


/* =========================================================
   EXPORT
========================================================= */

export {

    DEFAULT_CHARACTER,

    loadCharacter,

    saveCharacter,

    resetCharacter,

    setCharacterName,

    addMoney,

    removeMoney,

    depositMoney,

    withdrawMoney,

    changeHealth,

    changeEnergy,

    changeHunger,

    changeHappiness,

    setWantedLevel,

    increaseWanted,

    decreaseWanted,

    addInventoryItem,

    removeInventoryItem,

    buyHouse,

    buyVehicle,

    giveDrivingLicense,

    givePassport,

    setJob,

    increaseAge

};
```

;


/* =========================================================
   GET VEHICLE
========================================================= */

function getVehicle(
    vehicleId
) {

    return VEHICLE_DATABASE.find(

        vehicle =>
            vehicle.id === vehicleId

    ) || null;

}


/* =========================================================
   GET ALL VEHICLES
========================================================= */

function getAllVehicles() {

    return [
        ...VEHICLE_DATABASE
    ];

}


/* =========================================================
   GET BY CATEGORY
========================================================= */

function getVehiclesByCategory(
    category
) {

    return VEHICLE_DATABASE.filter(

        vehicle =>
            vehicle.category ===
            category

    );

}


/* =========================================================
   GET EMERGENCY VEHICLES
========================================================= */

function getEmergencyVehicles() {

    return VEHICLE_DATABASE.filter(

        vehicle =>
            vehicle.emergency === true

    );

}


/* =========================================================
   GET AFFORDABLE VEHICLES
========================================================= */

function getAffordableVehicles(
    money
) {

    return VEHICLE_DATABASE.filter(

        vehicle =>
            vehicle.price <= money

    );

}


/* =========================================================
   VEHICLE PRICE
========================================================= */

function getVehiclePrice(
    vehicleId
) {

    const vehicle =
        getVehicle(
            vehicleId
        );


    if (!vehicle) {

        return 0;

    }


    return vehicle.price;

}


/* =========================================================
   VEHICLE SPEED
========================================================= */

function getVehicleMaxSpeed(
    vehicleId
) {

    const vehicle =
        getVehicle(
            vehicleId
        );


    if (!vehicle) {

        return 0;

    }


    return vehicle.maxSpeed;

}


/* =========================================================
   EXPORT
========================================================= */

export {

    VEHICLE_DATABASE,

    getVehicle,

    getAllVehicles,

    getVehiclesByCategory,

    getEmergencyVehicles,

    getAffordableVehicles,

    getVehiclePrice,

    getVehicleMaxSpeed

};
````
