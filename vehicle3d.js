```javascript
/* =========================================================
   LIFORA 3D VEHICLE SYSTEM
========================================================= */

import {
    getVehicle
} from "./vehicles.js";


class Vehicle3DManager {

    constructor(scene) {

        this.scene = scene;

        this.vehicles = [];

    }


    /* =====================================================
       CREATE VEHICLE
    ===================================================== */

    createVehicle(
        vehicleId,
        x = 0,
        y = 0,
        z = 0
    ) {

        const data =
            getVehicle(vehicleId);


        if (!data) {

            console.error(
                "Vehicle not found:",
                vehicleId
            );

            return null;

        }


        const vehicle =
            this.buildVehicle(data);


        vehicle.position.set(
            x,
            y,
            z
        );


        vehicle.userData = {

            id:
                data.id,

            name:
                data.name,

            category:
                data.category,

            maxSpeed:
                data.maxSpeed,

            acceleration:
                data.acceleration,

            handling:
                data.handling,

            fuel:
                data.fuel,

            maxFuel:
                data.fuel,

            emergency:
                data.emergency,

            speed:
                0,

            engine:
                false,

            lights:
                false

        };


        this.scene.add(
            vehicle
        );


        this.vehicles.push(
            vehicle
        );


        return vehicle;

    }


    /* =====================================================
       BUILD VEHICLE
    ===================================================== */

    buildVehicle(
        data
    ) {

        const vehicle =
            new THREE.Group();


        const bodyMaterial =
            new THREE.MeshStandardMaterial({

                color:
                    data.color,

                roughness:
                    0.55,

                metalness:
                    0.2

            });


        const glassMaterial =
            new THREE.MeshStandardMaterial({

                color:
                    0x172027,

                roughness:
                    0.2,

                metalness:
                    0.5,

                transparent:
                    true,

                opacity:
                    0.75

            });


        /* =================================================
           BODY
        ================================================= */

        let bodyWidth = 2.1;

        let bodyHeight = 0.65;

        let bodyLength = 4.2;


        if (
            data.category ===
            "bike"
        ) {

            bodyWidth =
                0.8;

            bodyHeight =
                0.55;

            bodyLength =
                2.2;

        }


        if (
            data.category ===
            "truck"
        ) {

            bodyWidth =
                2.4;

            bodyHeight =
                1.0;

            bodyLength =
                6.0;

        }


        if (
            data.category ===
            "bus"
        ) {

            bodyWidth =
                2.6;

            bodyHeight =
                1.5;

            bodyLength =
                8.5;

        }


        const body =
            new THREE.Mesh(

                new THREE.BoxGeometry(

                    bodyWidth,

                    bodyHeight,

                    bodyLength

                ),

                bodyMaterial

            );


        body.position.y =
            0.9;


        body.castShadow =
            true;


        body.receiveShadow =
            true;


        vehicle.add(
            body
        );


        /* =================================================
           ROOF / CABIN
        ================================================= */

        if (
            data.category !==
            "bike"
        ) {

            const cabin =
                new THREE.Mesh(

                    new THREE.BoxGeometry(

                        bodyWidth * 0.82,

                        bodyHeight * 0.85,

                        bodyLength * 0.48

                    ),

                    bodyMaterial

                );


            cabin.position.set(

                0,

                1.45,

                -0.25

            );


            cabin.castShadow =
                true;


            vehicle.add(
                cabin
            );


            /* FRONT GLASS */

            const frontGlass =
                new THREE.Mesh(

                    new THREE.BoxGeometry(

                        bodyWidth * 0.72,

                        bodyHeight * 0.42,

                        0.05

                    ),

                    glassMaterial

                );


            frontGlass.position.set(

                0,

                1.48,

                -1.25

            );


            vehicle.add(
                frontGlass
            );


            /* REAR GLASS */

            const rearGlass =
                new THREE.Mesh(

                    new THREE.BoxGeometry(

                        bodyWidth * 0.72,

                        bodyHeight * 0.42,

                        0.05

                    ),

                    glassMaterial

                );


            rearGlass.position.set(

                0,

                1.48,

                0.75

            );


            vehicle.add(
                rearGlass
            );

        }


        /* =================================================
           WHEELS
        ================================================= */

        if (
            data.category ===
            "bike"
        ) {

            this.createBikeWheels(
                vehicle
            );

        } else {

            this.createCarWheels(
                vehicle,
                bodyWidth,
                bodyLength
            );

        }


        /* =================================================
           HEADLIGHTS
        ================================================= */

        this.createLights(
            vehicle,
            bodyWidth,
            bodyLength,
            data
        );


        /* =================================================
           EMERGENCY LIGHT
        ================================================= */

        if (
            data.emergency
        ) {

            this.createEmergencyBar(
                vehicle,
                bodyWidth
            );

        }


        return vehicle;

    }


    /* =====================================================
       CAR WHEELS
    ===================================================== */

    createCarWheels(
        vehicle,
        width,
        length
    ) {

        const wheelMaterial =
            new THREE.MeshStandardMaterial({

                color:
                    0x111111,

                roughness:
                    0.85

            });


        const positions = [

            [
                -width / 2 - 0.05,
                0.48,
                -length / 2 + 0.8
            ],

            [
                width / 2 + 0.05,
                0.48,
                -length / 2 + 0.8
            ],

            [
                -width / 2 - 0.05,
                0.48,
                length / 2 - 0.8
            ],

            [
                width / 2 + 0.05,
                0.48,
                length / 2 - 0.8
            ]

        ];


        positions.forEach(
            position => {

                const wheel =
                    new THREE.Mesh(

                        new THREE.CylinderGeometry(

                            0.42,
                            0.42,
                            0.28,
                            16

                        ),

                        wheelMaterial

                    );


                wheel.rotation.z =
                    Math.PI / 2;


                wheel.position.set(

                    position[0],
                    position[1],
                    position[2]

                );


                wheel.castShadow =
                    true;


                vehicle.add(
                    wheel
                );

            }
        );

    }


    /* =====================================================
       BIKE WHEELS
    ===================================================== */

    createBikeWheels(
        vehicle
    ) {

        const material =
            new THREE.MeshStandardMaterial({

                color:
                    0x111111

            });


        const positions = [

            [0, 0.45, -0.75],

            [0, 0.45, 0.75]

        ];


        positions.forEach(
            position => {

                const wheel =
                    new THREE.Mesh(

                        new THREE.CylinderGeometry(

                            0.38,
                            0.38,
                            0.16,
                            16

                        ),

                        material

                    );


                wheel.rotation.z =
                    Math.PI / 2;


                wheel.position.set(

                    position[0],
                    position[1],
                    position[2]

                );


                vehicle.add(
                    wheel
                );

            }
        );

    }


    /* =====================================================
       LIGHTS
    ===================================================== */

    createLights(
        vehicle,
        width,
        length,
        data
    ) {

        const headlightMaterial =
            new THREE.MeshStandardMaterial({

                color:
                    0xffffff,

                emissive:
                    0xffffff,

                emissiveIntensity:
                    1

            });


        const tailMaterial =
            new THREE.MeshStandardMaterial({

                color:
                    0xff0000,

                emissive:
                    0xff0000,

                emissiveIntensity:
                    0.5

            });


        const headlightPositions = [

            [
                -width * 0.32,
                0.95,
                -length / 2 - 0.03
            ],

            [
                width * 0.32,
                0.95,
                -length / 2 - 0.03
            ]

        ];


        headlightPositions.forEach(
            position => {

                const light =
                    new THREE.Mesh(

                        new THREE.BoxGeometry(

                            0.28,
                            0.18,
                            0.08

                        ),

                        headlightMaterial

                    );


                light.position.set(

                    position[0],
                    position[1],
                    position[2]

                );


                light.userData.isHeadlight =
                    true;


                vehicle.add(
                    light
                );

            }
        );


        const tailPositions = [

            [
                -width * 0.32,
                0.95,
                length / 2 + 0.03
            ],

            [
                width * 0.32,
                0.95,
                length / 2 + 0.03
            ]

        ];


        tailPositions.forEach(
            position => {

                const light =
                    new THREE.Mesh(

                        new THREE.BoxGeometry(

                            0.28,
                            0.18,
                            0.08

                        ),

                        tailMaterial

                    );


                light.position.set(

                    position[0],
                    position[1],
                    position[2]

                );


                vehicle.add(
                    light
                );

            }
        );

    }


    /* =====================================================
       EMERGENCY LIGHT BAR
    ===================================================== */

    createEmergencyBar(
        vehicle,
        width
    ) {

        const bar =
            new THREE.Group();


        const redMaterial =
            new THREE.MeshStandardMaterial({

                color:
                    0xff0000,

                emissive:
                    0xff0000,

                emissiveIntensity:
                    2

            });


        const blueMaterial =
            new THREE.MeshStandardMaterial({

                color:
                    0x0066ff,

                emissive:
                    0x0066ff,

                emissiveIntensity:
                    2

            });


        const red =
            new THREE.Mesh(

                new THREE.BoxGeometry(

                    width * 0.38,
                    0.12,
                    0.3

                ),

                redMaterial

            );


        red.position.x =
            -width * 0.19;


        const blue =
            new THREE.Mesh(

                new THREE.BoxGeometry(

                    width * 0.38,
                    0.12,
                    0.3

                ),

                blueMaterial

            );


        blue.position.x =
            width * 0.19;


        bar.add(
            red
        );


        bar.add(
            blue
        );


        bar.position.y =
            2.05;


        bar.userData.emergencyBar =
            true;


        vehicle.add(
            bar
        );

    }


    /* =====================================================
       START ENGINE
    ===================================================== */

    startEngine(
        vehicle
    ) {

        if (!vehicle) {

            return;

        }


        vehicle.userData.engine =
            true;


        vehicle.userData.lights =
            true;


        this.setLights(
            vehicle,
            true
        );

    }


    /* =====================================================
       STOP ENGINE
    ===================================================== */

    stopEngine(
        vehicle
    ) {

        if (!vehicle) {

            return;

        }


        vehicle.userData.engine =
            false;


        vehicle.userData.speed =
            0;


        vehicle.userData.lights =
            false;


        this.setLights(
            vehicle,
            false
        );

    }


    /* =====================================================
       LIGHT CONTROL
    ===================================================== */

    setLights(
        vehicle,
        enabled
    ) {

        if (!vehicle) {

            return;

        }


        vehicle.traverse(
            object => {

                if (
                    object.userData &&
                    object.userData.isHeadlight
                ) {

                    object.visible =
                        enabled;

                }

            }
        );

    }


    /* =====================================================
       DRIVE
    ===================================================== */

    drive(
        vehicle,
        throttle,
        steering,
        delta
    ) {

        if (
            !vehicle ||
            !vehicle.userData.engine
        ) {

            return;

        }


        const data =
            getVehicle(
                vehicle.userData.id
            );


        if (!data) {

            return;

        }


        const acceleration =
            data.acceleration;


        const maxSpeed =
            data.maxSpeed;


        let speed =
            vehicle.userData.speed;


        speed +=
            throttle *
            acceleration *
            delta;


        /* BRAKING */

        if (
            throttle === 0
        ) {

            speed *=
                Math.pow(
                    0.90,
                    delta * 60
                );

        }


        /* LIMIT SPEED */

        const speedLimit =
            maxSpeed /
            12;


        speed =
            Math.max(

                -speedLimit * 0.5,

                Math.min(
                    speed,
                    speedLimit
                )

            );


        vehicle.userData.speed =
            speed;


        /* STEERING */

        if (
            Math.abs(speed) >
            0.05
        ) {

            vehicle.rotation.y +=

                steering *
                data.handling *
                delta *
                Math.min(
                    1,
                    Math.abs(speed)
                );

        }


        /* MOVE */

        vehicle.translateZ(
            -speed *
            delta
        );


        /* FUEL */

        if (
            Math.abs(speed) >
            0.05
        ) {

            vehicle.userData.fuel -=

                Math.abs(speed) *
                delta *
                0.02;

        }


        if (
            vehicle.userData.fuel <
            0
        ) {

            vehicle.userData.fuel =
                0;

            vehicle.userData.speed =
                0;

        }

    }


    /* =====================================================
       UPDATE
    ===================================================== */

    update(
        delta
    ) {

        this.vehicles.forEach(
            vehicle => {

                if (
                    !vehicle ||
                    !vehicle.parent
                ) {

                    return;

                }


                const speed =
                    vehicle.userData.speed ||
                    0;


                /* WHEEL ROTATION */

                vehicle.traverse(
                    object => {

                        if (
                            object.geometry &&
                            object.geometry.type ===
                            "CylinderGeometry"
                        ) {

                            object.rotation.x +=
                                speed *
                                delta *
                                2;

                        }

                    }
                );


                /* EMERGENCY LIGHT */

                if (
                    vehicle.userData.emergency
                ) {

                    const bar =
                        vehicle.children.find(

                            child =>
                                child.userData &&
                                child.userData.emergencyBar

                        );


                    if (bar) {

                        bar.rotation.y +=
                            delta * 5;

                    }

                }

            }
        );

    }


    /* =====================================================
       REMOVE VEHICLE
    ===================================================== */

    removeVehicle(
        vehicle
    ) {

        if (!vehicle) {

            return;

        }


        this.scene.remove(
            vehicle
        );


        const index =
            this.vehicles.indexOf(
                vehicle
            );


        if (
            index !== -1
        ) {

            this.vehicles.splice(
                index,
                1
            );

        }

    }


    /* =====================================================
       REMOVE ALL
    ===================================================== */

    removeAllVehicles() {

        this.vehicles.forEach(
            vehicle => {

                this.scene.remove(
                    vehicle
                );

            }
        );


        this.vehicles = [];

    }

}


export {

    Vehicle3DManager

};
```
