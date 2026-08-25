```javascript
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
   CONTROLS
========================================================= */

function setupControls() {

    window.addEventListener(
        "keydown",
        event => {

            game.keys[
                event.code
            ] = true;


            if (
                event.code ===
                "KeyE"
            ) {

                toggleVehicle();

            }


            if (
                event.code ===
                "Escape"
            ) {

                togglePause();

            }

        }
    );


    window.addEventListener(
        "keyup",
        event => {

            game.keys[
                event.code
            ] = false;

        }
    );

}


/* =========================================================
   VEHICLE ENTER / EXIT
========================================================= */

function toggleVehicle() {

    if (
        !game.currentVehicle
    ) {

        return;

    }


    const distance =
        game.player.object.position
            .distanceTo(

                game.currentVehicle.position

            );


    if (
        distance > 5
    ) {

        return;

    }


    if (
        game.currentVehicle.userData.engine
    ) {

        game.vehicleManager
            .stopEngine(
                game.currentVehicle
            );

        game.player.object.visible =
            true;

    } else {

        game.vehicleManager
            .startEngine(
                game.currentVehicle
            );

        game.player.object.visible =
            false;

    }

}


/* =========================================================
   UPDATE PLAYER
========================================================= */

function updatePlayer(
    delta
) {

    if (
        !game.player.object ||
        game.currentVehicle?.userData.engine
    ) {

        return;

    }


    const speed =
        7 *
        delta;


    if (
        game.keys[
            "KeyW"
        ]
    ) {

        game.player.object
            .translateZ(
                -speed
            );

    }


    if (
        game.keys[
            "KeyS"
        ]
    ) {

        game.player.object
            .translateZ(
                speed
            );

    }


    if (
        game.keys[
            "KeyA"
        ]
    ) {

        game.player.object
            .rotation.y +=
                2 *
                delta;

    }


    if (
        game.keys[
            "KeyD"
        ]
    ) {

        game.player.object
            .rotation.y -=
                2 *
                delta;

    }

}


/* =========================================================
   UPDATE VEHICLE
========================================================= */

function updateVehicle(
    delta
) {

    if (
        !game.currentVehicle
    ) {

        return;

    }


    if (
        !game.currentVehicle.userData.engine
    ) {

        return;

    }


    let throttle =
        0;


    let steering =
        0;


    if (
        game.keys[
            "KeyW"
        ] ||
        game.keys[
            "ArrowUp"
        ]
    ) {

        throttle =
            1;

    }


    if (
        game.keys[
            "KeyS"
        ] ||
        game.keys[
            "ArrowDown"
        ]
    ) {

        throttle =
            -1;

    }


    if (
        game.keys[
            "KeyA"
        ] ||
        game.keys[
            "ArrowLeft"
        ]
    ) {

        steering =
            1;

    }


    if (
        game.keys[
            "KeyD"
        ] ||
        game.keys[
            "ArrowRight"
        ]
    ) {

        steering =
            -1;

    }


    game.vehicleManager.drive(

        game.currentVehicle,

        throttle,

        steering,

        delta

    );


    game.player.object.position.copy(

        game.currentVehicle.position

    );

}


/* =========================================================
   CAMERA
========================================================= */

function updateCamera(
    delta
) {

    let target;


    if (
        game.currentVehicle &&
        game.currentVehicle.userData.engine
    ) {

        target =
            game.currentVehicle;

    } else {

        target =
            game.player.object;

    }


    if (!target) {

        return;

    }


    const desiredPosition =
        new THREE.Vector3(

            0,
            5,
            9

        );


    desiredPosition.applyQuaternion(

        target.quaternion

    );


    desiredPosition.add(

        target.position

    );


    game.camera.position.lerp(

        desiredPosition,

        Math.min(
            1,
            delta * 5
        )

    );


    game.camera.lookAt(

        target.position.x,

        target.position.y + 1,

        target.position.z

    );

}


/* =========================================================
   UI
========================================================= */

function updateUI() {

    const old =
        document.getElementById(
            "lifora-ui"
        );


    if (old) {

        old.remove();

    }


    const ui =
        document.createElement(
            "div"
        );


    ui.id =
        "lifora-ui";


    ui.style.position =
        "fixed";


    ui.style.top =
        "20px";


    ui.style.left =
        "20px";


    ui.style.padding =
        "14px 18px";


    ui.style.background =
        "rgba(0,0,0,.65)";


    ui.style.color =
        "white";


    ui.style.borderRadius =
        "12px";


    ui.style.fontFamily =
        "Arial";


    ui.style.zIndex =
        "1000";


    ui.innerHTML = `

        <strong>
            🌍 LIFORA
        </strong>

        <br>

        💰 Money:
        <span id="lifora-money">
            ${game.player.money}
        </span>

        <br>

        ❤️ Health:
        <span id="lifora-health">
            ${game.player.health}
        </span>

        <br>

        ⚡ Energy:
        <span id="lifora-energy">
            ${game.player.energy}
        </span>

        <br><br>

        <small>
            W A S D = Move / Drive
            <br>
            E = Enter / Exit Vehicle
            <br>
            ESC = Pause
        </small>

    `;


    document.body.appendChild(
        ui
    );

}


/* =========================================================
   REFRESH UI
========================================================= */

function refreshUI() {

    const money =
        document.getElementById(
            "lifora-money"
        );


    const health =
        document.getElementById(
            "lifora-health"
        );


    const energy =
        document.getElementById(
            "lifora-energy"
        );


    if (money) {

        money.innerText =
            Math.floor(
                game.player.money
            );

    }


    if (health) {

        health.innerText =
            Math.floor(
                game.player.health
            );

    }


    if (energy) {

        energy.innerText =
            Math.floor(
                game.player.energy
            );

    }

}


/* =========================================================
   PAUSE
========================================================= */

function togglePause() {

    game.paused =
        !game.paused;


    if (
        game.paused
    ) {

        console.log(
            "LIFORA paused"
        );

    } else {

        console.log(
            "LIFORA resumed"
        );

    }

}


/* =========================================================
   RESIZE
========================================================= */

function resizeGame() {

    if (
        !game.camera ||
        !game.renderer
    ) {

        return;

    }


    game.camera.aspect =
        window.innerWidth /
        window.innerHeight;


    game.camera.updateProjectionMatrix();


    game.renderer.setSize(

        window.innerWidth,

        window.innerHeight

    );

}


/* =========================================================
   MAIN GAME LOOP
========================================================= */

function gameLoop() {

    requestAnimationFrame(
        gameLoop
    );


    if (
        !game.running ||
        game.paused
    ) {

        return;

    }


    const delta =
        Math.min(

            game.clock.getDelta(),

            0.05

        );


    updatePlayer(
        delta
    );


    updateVehicle(
        delta
    );


    updateCamera(
        delta
    );


    game.vehicleManager.update(
        delta
    );


    refreshUI();


    game.renderer.render(

        game.scene,

        game.camera

    );

}


/* =========================================================
   SAVE GAME
========================================================= */

function saveGame() {

    if (
        game.player
    ) {

        saveCharacter(
            game.player
        );

    }

}


/* =========================================================
   AUTO SAVE
========================================================= */

setInterval(

    () => {

        saveGame();

    },

    30000

);


/* =========================================================
   START WHEN PAGE LOADS
========================================================= */

if (
    document.readyState ===
    "loading"
) {

    document.addEventListener(

        "DOMContentLoaded",

        startGame

    );

} else {

    startGame();

}


/* =========================================================
   GLOBAL ACCESS
========================================================= */

window.LIFORA =
    game;

window.startLIFORA =
    startGame;

window.saveLIFORA =
    saveGame;
```
