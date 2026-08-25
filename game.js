/* =========================================================
   LIFORA GAME ENGINE
   Main connection file
========================================================= */

import {
    LIFORA_WORLD,
    WORLD_SETTINGS
} from "./world.js";

import {
    loadCharacter,
    saveCharacter
} from "./character.js";

import {
    VEHICLE_DATABASE,
    getVehicle
} from "./vehicles.js";

import {
    Vehicle3DManager
} from "./vehicle3d.js";


/* =========================================================
   GAME STATE
========================================================= */

const game = {

    running: false,

    paused: false,

    scene: null,

    camera: null,

    renderer: null,

    clock: null,

    vehicleManager: null,

    player: null,

    currentVehicle: null,

    keys: {},

    worldObjects: [],

    npcObjects: [],

    trafficObjects: [],

    initialized: false

};


/* =========================================================
   START GAME
========================================================= */

async function startGame() {

    if (
        game.initialized
    ) {

        return;

    }


    console.log(
        "Starting LIFORA..."
    );


    /* PLAYER */

    game.player =
        loadCharacter();


    /* THREE SCENE */

    createScene();


    /* WORLD */

    createWorld();


    /* PLAYER */

    createPlayer();


    /* VEHICLES */

    game.vehicleManager =
        new Vehicle3DManager(
            game.scene
        );


    createStarterVehicle();


    /* CONTROLS */

    setupControls();


    /* RESIZE */

    window.addEventListener(
        "resize",
        resizeGame
    );


    game.initialized =
        true;


    game.running =
        true;


    game.clock =
        new THREE.Clock();


    requestAnimationFrame(
        gameLoop
    );


    updateUI();


    console.log(
        "LIFORA started successfully."
    );

}


/* =========================================================
   CREATE THREE SCENE
========================================================= */

function createScene() {

    game.scene =
        new THREE.Scene();


    game.scene.background =
        new THREE.Color(
            0x87ceeb
        );


    game.camera =
        new THREE.PerspectiveCamera(

            65,

            window.innerWidth /
            window.innerHeight,

            0.1,

            3000

        );


    game.camera.position.set(

        0,
        6,
        10

    );


    game.renderer =
        new THREE.WebGLRenderer({

            antialias:
                true,

            powerPreference:
                "high-performance"

        });


    game.renderer.setSize(

        window.innerWidth,

        window.innerHeight

    );


    game.renderer.setPixelRatio(

        Math.min(
            window.devicePixelRatio,
            2
        )

    );


    game.renderer.shadowMap.enabled =
        true;


    game.renderer.shadowMap.type =
        THREE.PCFSoftShadowMap;


    document.body.appendChild(
        game.renderer.domElement
    );


    /* LIGHT */

    const sunlight =
        new THREE.DirectionalLight(

            0xffffff,

            2

        );


    sunlight.position.set(

        100,
        200,
        100

    );


    sunlight.castShadow =
        true;


    sunlight.shadow.mapSize.width =
        2048;


    sunlight.shadow.mapSize.height =
        2048;


    game.scene.add(
        sunlight
    );


    const ambient =
        new THREE.HemisphereLight(

            0xbfe9ff,

            0x334455,

            1.2

        );


    game.scene.add(
        ambient
    );

}


/* =========================================================
   CREATE WORLD
========================================================= */

function createWorld() {

    /* GROUND */

    const groundGeometry =
        new THREE.PlaneGeometry(

            LIFORA_WORLD.worldSize * 2,

            LIFORA_WORLD.worldSize * 2

        );


    const groundMaterial =
        new THREE.MeshStandardMaterial({

            color:
                0x4f8f42,

            roughness:
                1

        });


    const ground =
        new THREE.Mesh(

            groundGeometry,

            groundMaterial

        );


    ground.rotation.x =
        -Math.PI / 2;


    ground.receiveShadow =
        true;


    game.scene.add(
        ground
    );


    game.worldObjects.push(
        ground
    );


    /* ROADS */

    createRoads();


    /* BUILDINGS */

    createBuildings();


    /* TREES */

    createTrees();


    /* WATER */

    createWater();

}


/* =========================================================
   ROADS
========================================================= */

function createRoads() {

    const roadMaterial =
        new THREE.MeshStandardMaterial({

            color:
                0x303030,

            roughness:
                0.9

        });


    LIFORA_WORLD.roads =
        LIFORA_WORLD.roads ||
        [];


    LIFORA_WORLD.roads.forEach(
        road => {

            const geometry =
                new THREE.BoxGeometry(

                    road.rotation ?
                        road.length :
                        road.width,

                    0.08,

                    road.rotation ?
                        road.width :
                        road.length

                );


            const mesh =
                new THREE.Mesh(

                    geometry,

                    roadMaterial

                );


            mesh.position.set(

                road.x,

                0.04,

                road.z

            );


            if (
                road.rotation
            ) {

                mesh.rotation.y =
                    road.rotation;

            }


            mesh.receiveShadow =
                true;


            game.scene.add(
                mesh
            );


            game.worldObjects.push(
                mesh
            );

        }
    );

}


/* =========================================================
   BUILDINGS
========================================================= */

function createBuildings() {

    const buildingList =
        LIFORA_WORLD.buildings ||
        [];


    buildingList
        .slice(
            0,
            WORLD_SETTINGS.maximumBuildings
        )
        .forEach(
            building => {

                const geometry =
                    new THREE.BoxGeometry(

                        building.width ||
                            10,

                        building.height ||
                            6,

                        building.depth ||
                            10

                    );


                const material =
                    new THREE.MeshStandardMaterial({

                        color:
                            getBuildingColor(
                                building.type
                            ),

                        roughness:
                            0.8

                    });


                const mesh =
                    new THREE.Mesh(

                        geometry,

                        material

                    );


                mesh.position.set(

                    building.x,

                    (
                        building.height ||
                        6
                    ) / 2,

                    building.z

                );


                mesh.castShadow =
                    true;


                mesh.receiveShadow =
                    true;


                mesh.userData.type =
                    building.type;


                mesh.userData.id =
                    building.id;


                game.scene.add(
                    mesh
                );


                game.worldObjects.push(
                    mesh
                );

            }
        );

}


/* =========================================================
   BUILDING COLORS
========================================================= */

function getBuildingColor(
    type
) {

    switch (
        type
    ) {

        case "hospital":
            return 0xffffff;

        case "police":
            return 0x263238;

        case "college":
            return 0xd7ccc8;

        case "court":
            return 0xc5a880;

        case "bank":
            return 0x78909c;

        case "government":
            return 0x8d9eab;

        case "dealership":
            return 0x546e7a;

        case "bus_station":
            return 0x455a64;

        case "airport":
            return 0x90a4ae;

        case "university":
            return 0x6d4c41;

        default:
            return 0xb0bec5;

    }

}


/* =========================================================
   TREES
========================================================= */

function createTrees() {

    const treeMaterial =
        new THREE.MeshStandardMaterial({

            color:
                0x1b5e20

        });


    const trunkMaterial =
        new THREE.MeshStandardMaterial({

            color:
                0x5d4037

        });


    for (
        let i = 0;
        i < 300;
        i++
    ) {

        const tree =
            new THREE.Group();


        const trunk =
            new THREE.Mesh(

                new THREE.CylinderGeometry(

                    0.25,
                    0.35,
                    2,
                    8

                ),

                trunkMaterial

            );


        trunk.position.y =
            1;


        const leaves =
            new THREE.Mesh(

                new THREE.SphereGeometry(

                    1.5,
                    10,
                    10

                ),

                treeMaterial

            );


        leaves.position.y =
            2.8;


        tree.add(
            trunk
        );


        tree.add(
            leaves
        );


        tree.position.set(

            (
                Math.random() -
                0.5
            ) *
            900,

            0,

            (
                Math.random() -
                0.5
            ) *
            900

        );


        tree.traverse(
            object => {

                if (
                    object.isMesh
                ) {

                    object.castShadow =
                        true;

                    object.receiveShadow =
                        true;

                }

            }
        );


        game.scene.add(
            tree
        );

        game.worldObjects.push(
            tree
        );

    }

}


/* =========================================================
   WATER
========================================================= */

function createWater() {

    const geometry =
        new THREE.PlaneGeometry(

            500,

            700

        );


    const material =
        new THREE.MeshStandardMaterial({

            color:
                0x168aad,

            transparent:
                true,

            opacity:
                0.72,

            roughness:
                0.15,

            metalness:
                0.1

        });


    const water =
        new THREE.Mesh(

            geometry,

            material

        );


    water.rotation.x =
        -Math.PI / 2;


    water.position.set(

        500,

        0.12,

        100

    );


    game.scene.add(
        water
    );


    game.worldObjects.push(
        water
    );

}


/* =========================================================
   PLAYER
========================================================= */

function createPlayer() {

    const group =
        new THREE.Group();


    const bodyMaterial =
        new THREE.MeshStandardMaterial({

            color:
                0x1565c0

        });


    const body =
        new THREE.Mesh(

            new THREE.CapsuleGeometry(

                0.45,
                1.0,
                6,
                12

            ),

            bodyMaterial

        );


    body.position.y =
        1;


    body.castShadow =
        true;


    group.add(
        body
    );


    group.position.set(

        0,
        0,
        0

    );


    game.scene.add(
        group
    );


    game.player.object =
        group;

}


/* =========================================================
   STARTER VEHICLE
========================================================= */

function createStarterVehicle() {

    const starter =
        VEHICLE_DATABASE.find(

            vehicle =>
                vehicle.category ===
                "car"

        );


    if (!starter) {

        return;

    }


    game.currentVehicle =
        game.vehicleManager.createVehicle(

            starter.id,

            0,
            0,
            8

        );


    if (
        game.currentVehicle
    ) {

        game.currentVehicle.rotation.y =
            Math.PI;

    }

}


/* =========================================================
   CONTROLS & UI
========================================================= */

function setupControls() {

    window.addEventListener(
        "keydown",
        (e) => {
            game.keys[e.key.toLowerCase()] = true;
        }
    );

    window.addEventListener(
        "keyup",
        (e) => {
            game.keys[e.key.toLowerCase()] = false;
        }
    );

}

function updateUI() {
    const ui = document.getElementById("lifora-ui") || document.body;

    if (game.player) {
        ui.innerHTML = `
            <strong>LIFORA</strong>
            <br>
            Money: <span id="lifora-money">${game.player.money}</span>
            <br>
            Health: <span id="lifora-health">${game.player.health}</span>
            <br>
            Energy: <span id="lifora-energy">${game.player.energy}</span>
            <br><br>
            <small>
                W A S D = Move / Drive
                <br>
                E = Enter / Exit Vehicle
                <br>
                ESC = Pause
            </small>
        `;
    }
} 