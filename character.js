```javascript
/* =========================================================
   LIFORA CHARACTER SYSTEM
========================================================= */


/* =========================================================
   DEFAULT PLAYER
========================================================= */

const DEFAULT_CHARACTER = {

    id:
        "PLAYER_001",

    name:
        "LIFORA Player",

    gender:
        "unknown",

    age:
        18,


    /* LOCATION */

    position: {

        x:
            0,

        y:
            0,

        z:
            0

    },


    rotation:
        0,


    /* PLAYER STATS */

    health:
        100,

    maxHealth:
        100,

    energy:
        100,

    maxEnergy:
        100,


    /* MONEY */

    money:
        500,


    bankMoney:
        0,


    /* INVENTORY */

    inventory: [],


    /* VEHICLES */

    ownedVehicles: [],


    /* JOB */

    job:
        "Unemployed",


    /* LICENSE */

    drivingLicense:
        false,


    /* GAME */

    wantedLevel:
        0,


    experience:
        0,


    level:
        1

};


/* =========================================================
   LOAD CHARACTER
========================================================= */

function loadCharacter() {

    try {

        const saved =
            localStorage.getItem(
                "LIFORA_CHARACTER"
            );


        if (!saved) {

            return {

                ...DEFAULT_CHARACTER,

                position: {
                    ...DEFAULT_CHARACTER.position
                },

                inventory: [],

                ownedVehicles: []

            };

        }


        const data =
            JSON.parse(
                saved
            );


        return {

            ...DEFAULT_CHARACTER,

            ...data,

            position: {

                ...DEFAULT_CHARACTER.position,

                ...(data.position || {})

            },

            inventory:
                Array.isArray(
                    data.inventory
                )
                    ? data.inventory
                    : [],

            ownedVehicles:
                Array.isArray(
                    data.ownedVehicles
                )
                    ? data.ownedVehicles
                    : []

        };

    }

    catch (
        error
    ) {

        console.error(
            "Character loading failed:",
            error
        );


        return {

            ...DEFAULT_CHARACTER,

            position: {
                ...DEFAULT_CHARACTER.position
            },

            inventory: [],

            ownedVehicles: []

        };

    }

}


/* =========================================================
   SAVE CHARACTER
========================================================= */

function saveCharacter(
    character
) {

    if (!character) {

        return false;

    }


    try {

        localStorage.setItem(

            "LIFORA_CHARACTER",

            JSON.stringify(
                character
            )

        );


        return true;

    }

    catch (
        error
    ) {

        console.error(
            "Character save failed:",
            error
        );


        return false;

    }

}


/* =========================================================
   RESET CHARACTER
========================================================= */

function resetCharacter() {

    localStorage.removeItem(
        "LIFORA_CHARACTER"
    );


    return {

        ...DEFAULT_CHARACTER,

        position: {
            ...DEFAULT_CHARACTER.position
        },

        inventory: [],

        ownedVehicles: []

    };

}


/* =========================================================
   ADD MONEY
========================================================= */

function addMoney(
    character,
    amount
) {

    if (
        !character ||
        typeof amount !==
        "number"
    ) {

        return false;

    }


    character.money +=
        amount;


    return true;

}


/* =========================================================
   REMOVE MONEY
========================================================= */

function removeMoney(
    character,
    amount
) {

    if (
        !character ||
        typeof amount !==
        "number"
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


    return true;

}


/* =========================================================
   ADD BANK MONEY
========================================================= */

function addBankMoney(
    character,
    amount
) {

    if (
        !character ||
        amount <= 0
    ) {

        return false;

    }


    character.bankMoney +=
        amount;


    return true;

}


/* =========================================================
   REMOVE BANK MONEY
========================================================= */

function removeBankMoney(
    character,
    amount
) {

    if (
        !character ||
        amount <= 0 ||
        character.bankMoney <
        amount
    ) {

        return false;

    }


    character.bankMoney -=
        amount;


    return true;

}


/* =========================================================
   DAMAGE
========================================================= */

function damageCharacter(
    character,
    amount
) {

    if (
        !character
    ) {

        return;

    }


    character.health -=
        Math.max(
            0,
            amount
        );


    if (
        character.health <
        0
    ) {

        character.health =
            0;

    }


    return character.health;

}


/* =========================================================
   HEAL
========================================================= */

function healCharacter(
    character,
    amount
) {

    if (
        !character
    ) {

        return;

    }


    character.health +=
        Math.max(
            0,
            amount
        );


    if (
        character.health >
        character.maxHealth
    ) {

        character.health =
            character.maxHealth;

    }


    return character.health;

}


/* =========================================================
   ENERGY
========================================================= */

function useEnergy(
    character,
    amount
) {

    if (
        !character ||
        character.energy <
        amount
    ) {

        return false;

    }


    character.energy -=
        amount;


    return true;

}


/* =========================================================
   RESTORE ENERGY
========================================================= */

function restoreEnergy(
    character,
    amount
) {

    if (
        !character
    ) {

        return;

    }


    character.energy +=
        amount;


    if (
        character.energy >
        character.maxEnergy
    ) {

        character.energy =
            character.maxEnergy;

    }


    return character.energy;

}


/* =========================================================
   ADD EXPERIENCE
========================================================= */

function addExperience(
    character,
    amount
) {

    if (
        !character ||
        amount <= 0
    ) {

        return;

    }


    character.experience +=
        amount;


    const required =
        character.level *
        100;


    if (
        character.experience >=
        required
    ) {

        character.experience -=
            required;


        character.level +=
            1;

    }


    return character.level;

}


/* =========================================================
   ADD INVENTORY ITEM
========================================================= */

function addInventoryItem(
    character,
    item
) {

    if (
        !character ||
        !item
    ) {

        return false;

    }


    character.inventory.push(
        item
    );


    return true;

}


/* =========================================================
   REMOVE INVENTORY ITEM
========================================================= */

function removeInventoryItem(
    character,
    itemId
) {

    if (
        !character
    ) {

        return false;

    }


    const index =
        character.inventory.findIndex(

            item =>
                item.id ===
                itemId

        );


    if (
        index === -1
    ) {

        return false;

    }


    character.inventory.splice(
        index,
        1
    );


    return true;

}


/* =========================================================
   OWN VEHICLE
========================================================= */

function addOwnedVehicle(
    character,
    vehicleId
) {

    if (
        !character
    ) {

        return false;

    }


    if (
        character.ownedVehicles
            .includes(
                vehicleId
            )
    ) {

        return false;

    }


    character.ownedVehicles.push(
        vehicleId
    );


    return true;

}


/* =========================================================
   REMOVE OWNED VEHICLE
========================================================= */

function removeOwnedVehicle(
    character,
    vehicleId
) {

    if (
        !character
    ) {

        return false;

    }


    const index =
        character.ownedVehicles
            .indexOf(
                vehicleId
            );


    if (
        index === -1
    ) {

        return false;

    }


    character.ownedVehicles.splice(
        index,
        1
    );


    return true;

}


/* =========================================================
   SET JOB
========================================================= */

function setJob(
    character,
    job
) {

    if (
        !character ||
        !job
    ) {

        return false;

    }


    character.job =
        job;


    return true;

}


/* =========================================================
   DRIVING LICENSE
========================================================= */

function giveDrivingLicense(
    character
) {

    if (
        !character
    ) {

        return false;

    }


    character.drivingLicense =
        true;


    return true;

}


function removeDrivingLicense(
    character
) {

    if (
        !character
    ) {

        return false;

    }


    character.drivingLicense =
        false;


    return true;

}


/* =========================================================
   WANTED LEVEL
========================================================= */

function setWantedLevel(
    character,
    level
) {

    if (
        !character
    ) {

        return;

    }


    character.wantedLevel =
        Math.max(

            0,

            Math.min(
                5,
                level
            )

        );


    return character.wantedLevel;

}


/* =========================================================
   PLAYER ALIVE
========================================================= */

function isCharacterAlive(
    character
) {

    if (
        !character
    ) {

        return false;

    }


    return character.health >
        0;

}


/* =========================================================
   PLAYER PROFILE
========================================================= */

function getCharacterProfile(
    character
) {

    if (
        !character
    ) {

        return null;

    }


    return {

        id:
            character.id,

        name:
            character.name,

        age:
            character.age,

        money:
            character.money,

        bankMoney:
            character.bankMoney,

        health:
            character.health,

        energy:
            character.energy,

        job:
            character.job,

        level:
            character.level,

        experience:
            character.experience,

        wantedLevel:
            character.wantedLevel,

        drivingLicense:
            character.drivingLicense,

        vehicles:
            character.ownedVehicles.length

    };

}


/* =========================================================
   EXPORT
========================================================= */

export {

    DEFAULT_CHARACTER,

    loadCharacter,

    saveCharacter,

    resetCharacter,

    addMoney,

    removeMoney,

    addBankMoney,

    removeBankMoney,

    damageCharacter,

    healCharacter,

    useEnergy,

    restoreEnergy,

    addExperience,

    addInventoryItem,

    removeInventoryItem,

    addOwnedVehicle,

    removeOwnedVehicle,

    setJob,

    giveDrivingLicense,

    removeDrivingLicense,

    setWantedLevel,

    isCharacterAlive,

    getCharacterProfile

};
```
