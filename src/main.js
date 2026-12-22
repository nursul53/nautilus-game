const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();

    console.log('Telegram Mini App initialized');
    console.log('Platform:', tg.platform);
}
import Phaser from 'phaser';
import './style.css';

class OceanScene extends Phaser.Scene {
    constructor() {
        super('OceanScene');
    }

    create() {
        const viewWidth = this.scale.width;
        const viewHeight = this.scale.height;

        const width = 3200;
        const height = 2200;

        this.worldWidth = width;
        this.worldHeight = height;

        this.cameras.main.setBounds(0, 0, width, height);

        // Фон океана
        this.cameras.main.setBackgroundColor('#031523');

        const ocean = this.add.graphics();

        ocean.fillGradientStyle(
            0x092e43,
            0x092e43,
            0x010b19,
            0x010b19,
            1
        );

        ocean.fillRect(0, 0, width, height);

        // Морское дно
        ocean.fillStyle(0x102c38, 1);
        ocean.fillEllipse(180, height - 20, 500, 130);
        ocean.fillEllipse(width - 100, height + 10, 550, 170);

        // Камни
        for (let i = 0; i < 35; i++) {
            const x = Phaser.Math.Between(0, width);
            const y = Phaser.Math.Between(100, height);

            ocean.fillStyle(0x173b48, 0.8);
            ocean.fillEllipse(
                x,
                y,
                Phaser.Math.Between(15, 65),
                Phaser.Math.Between(10, 35)
            );
        }

        // Светящиеся растения
        this.plants = [];

        for (let i = 0; i < 20; i++) {
            const x = Phaser.Math.Between(30, width - 30);
            const y = Phaser.Math.Between(height - 150, height - 25);

            const plant = this.add.graphics();

            plant.lineStyle(2, 0x32b8a0, 0.8);
            plant.beginPath();
            plant.moveTo(x, y);

            plant.lineTo(x + 5, y - 25);
            plant.lineTo(x - 5, y - 45);

            plant.strokePath();

            plant.fillStyle(0x42d6c0, 0.8);
            plant.fillCircle(x - 5, y - 45, 3);

            this.plants.push(plant);
        }

        // Подводные частицы
        this.particles = [];

        for (let i = 0; i < 100; i++) {
            const particle = this.add.circle(
                Phaser.Math.Between(0, width),
                Phaser.Math.Between(0, height),
                Phaser.Math.Between(1, 2),
                0x8ddde8,
                Phaser.Math.FloatBetween(0.15, 0.6)
            );

            this.particles.push(particle);
        }

       

        // Создаём Наутилус
        // =====================================
// NAUTILUS — VICTORIAN SUBMARINE
// =====================================

this.createReefs();
this.createSeaweed();
this.createRocks();
this.createPlankton();
this.createJellyfish();
this.createShipwreck();
this.createCommandLine();
this.createJoystick();

this.submarine = this.add.container(
    width / 2,
    height / 2
);
// =====================================
// NAUTILUS — VOLUMETRIC SPOTLIGHT
// =====================================

const lightCanvas = document.createElement('canvas');

lightCanvas.width = 512;
lightCanvas.height = 256;

const ctx = lightCanvas.getContext('2d');

const imageData = ctx.createImageData(512, 256);

for (let x = 0; x < 512; x++) {
    for (let y = 0; y < 256; y++) {

        const t = x / 512;

        const center = 128;

        const distance = Math.abs(y - center) / 128;

        // Расширение светового конуса
        const beamWidth = 0.08 + t * 0.92;

        // Мягкие границы
        const edge = Phaser.Math.Clamp(
            (beamWidth - distance) * 7,
            0,
            1
        );

        const fade = Math.pow(1 - t, 0.65);

        const intensity = edge * fade * 0.30;

        const index = (y * 512 + x) * 4;

        imageData.data[index] = 100;
        imageData.data[index + 1] = 205;
        imageData.data[index + 2] = 255;
        imageData.data[index + 3] = intensity * 255;
    }
}

ctx.putImageData(imageData, 0, 0);

// Регистрируем текстуру
if (this.textures.exists('nautilus_light')) {
    this.textures.remove('nautilus_light');
}

this.textures.addCanvas('nautilus_light', lightCanvas);

// Добавляем свет к подлодке
this.spotlight = this.add.image(
    48,
    0,
    'nautilus_light'
);

this.spotlight.setOrigin(0, 0.5);
this.spotlight.setDisplaySize(430, 250);
this.spotlight.setAlpha(0.9);

// Свет находится позади корпуса
this.submarine.add(this.spotlight);

const ship = this.add.graphics();

// Основной корпус
ship.fillStyle(0x30271e, 1);
ship.fillEllipse(0, 0, 132, 48);

ship.fillStyle(0x967044, 1);
ship.fillEllipse(0, 0, 126, 43);

// Верхняя бронзовая поверхность
ship.fillStyle(0xb58a4d, 1);
ship.fillEllipse(0, -2, 112, 34);

// Центральная палуба
ship.fillStyle(0x72502e, 1);
ship.fillRoundedRect(-35, -13, 70, 26, 10);

ship.lineStyle(2, 0xd7b66f, 1);
ship.strokeRoundedRect(-35, -13, 70, 26, 10);

// Носовая часть
ship.fillStyle(0xc69b58, 1);
ship.fillTriangle(45, -14, 70, 0, 45, 14);

ship.lineStyle(2, 0xf0d18a, 1);
ship.lineBetween(45, -14, 70, 0);
ship.lineBetween(70, 0, 45, 14);

// Кормовые стабилизаторы
ship.fillStyle(0x876139, 1);
ship.fillTriangle(-45, -13, -65, -26, -57, 0);
ship.fillTriangle(-45, 13, -65, 26, -57, 0);

// Металлические ребра корпуса
ship.lineStyle(2, 0x573d28, 0.9);

for (let i = -3; i <= 3; i++) {
    ship.lineBetween(
        i * 14,
        -18,
        i * 14,
        18
    );
}

// Центральная рубка
ship.fillStyle(0x463b2b, 1);
ship.fillRoundedRect(-15, -12, 38, 24, 8);

ship.fillStyle(0x244d5c, 1);
ship.fillRoundedRect(-10, -9, 27, 18, 6);

ship.lineStyle(2, 0xe2c17c, 1);
ship.strokeRoundedRect(-15, -12, 38, 24, 8);

// Голубые иллюминаторы
for (let i = -2; i <= 2; i++) {
    ship.fillStyle(0x102f40, 1);
    ship.fillCircle(i * 19, 0, 5);

    ship.fillStyle(0x73dce9, 1);
    ship.fillCircle(i * 19, 0, 3);

    ship.fillStyle(0xd0ffff, 0.8);
    ship.fillCircle(i * 19 - 1, -1, 1);
}

// Боковые медные трубы
ship.lineStyle(3, 0x68472c, 1);

ship.lineBetween(-25, -19, 30, -19);
ship.lineBetween(-25, 19, 30, 19);

// Медные соединения
ship.fillStyle(0xd1a15b, 1);

for (let i = -2; i <= 2; i++) {
    ship.fillCircle(i * 15, -19, 3);
    ship.fillCircle(i * 15, 19, 3);
}

// Носовой прожектор
ship.fillStyle(0xb9a16d, 1);
ship.fillCircle(58, 0, 7);

ship.fillStyle(0x9af5ff, 1);
ship.fillCircle(59, 0, 4);

// Кормовая механика
ship.fillStyle(0xc49a55, 1);
ship.fillCircle(-57, 0, 7);

ship.fillStyle(0x493a28, 1);
ship.fillCircle(-57, 0, 3);

// Добавляем корпус в контейнер
this.submarine.add(ship);

this.submarine.setDepth(10);
// Камера следует за Наутилусом
this.cameras.main.startFollow(
    this.submarine,
    true,
    0.08,
    0.08
);
        // Управление
        this.keys = this.input.keyboard.addKeys(
            'W,A,S,D,UP,DOWN,LEFT,RIGHT'
        );

        this.speed = 0;
        this.rotationSpeed = 0;

        // Интерфейс
        this.add.text(25, 20, 'NAUTILUS', {
            fontSize: '24px',
            color: '#d9c18c',
            fontFamily: 'Georgia'
            
        }).setDepth(20).setScrollFactor(0);

        this.add.text(25, 52, 'DEEP OCEAN EXPEDITION', {
            fontSize: '11px',
            color: '#76a9b5',
            letterSpacing: 3
        }).setDepth(20).setScrollFactor(0);

        this.add.text(viewWidth - 25, 25,
            'WASD / ARROWS — MOVE', {
                fontSize: '12px',
                color: '#a7cbd4'
            }
        ).setOrigin(1, 0).setDepth(20).setScrollFactor(0);
    }
    createCommandLine() {
    // Контейнер консоли
    const consoleBox = document.createElement('div');

    consoleBox.style.cssText = `
        position: fixed;
        top: 20px;
        left: 20px;
        width: 420px;
        padding: 15px;
        background: rgba(3, 12, 22, 0.95);
        border: 1px solid #397b91;
        border-radius: 8px;
        color: #8deaff;
        font-family: monospace;
        z-index: 10000;
        display: none;
    `;

    // Заголовок
    const title = document.createElement('div');
    title.textContent = 'NAUTILUS TERMINAL v1.0';

    title.style.cssText = `
        margin-bottom: 12px;
        color: #65dce8;
        font-size: 14px;
    `;

    // История команд
    const output = document.createElement('div');

    output.style.cssText = `
        min-height: 55px;
        max-height: 150px;
        overflow-y: auto;
        margin-bottom: 10px;
        font-size: 13px;
        line-height: 1.6;
    `;

    output.textContent = 'Система готова. Введите команду.';

    // Поле ввода
    const input = document.createElement('input');

    input.type = 'text';
    input.placeholder = 'Введите команду...';

    input.style.cssText = `
        width: 100%;
        box-sizing: border-box;
        padding: 10px;
        background: #071b29;
        border: 1px solid #397b91;
        color: white;
        outline: none;
        font-family: monospace;
        font-size: 14px;
    `;

    consoleBox.appendChild(title);
    consoleBox.appendChild(output);
    consoleBox.appendChild(input);

    document.body.appendChild(consoleBox);

    this.commandConsole = consoleBox;
    this.commandInput = input;

    // Открытие и закрытие через F1
    this.inputOpen = false;

    this.inputKeyHandler = (event) => {
        if (event.code === 'F1') {
            event.preventDefault();

            this.inputOpen = !this.inputOpen;

            consoleBox.style.display =
                this.inputOpen ? 'block' : 'none';

            if (this.inputOpen) {
                input.focus();
            } else {
                input.blur();
            }
        }
    };

    document.addEventListener('keydown', this.inputKeyHandler);

    // Выполнение команды
    input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            const command = input.value.trim();

            if (command) {
                this.executeCommand(command);
                input.value = '';
            }
        }

        if (event.key === 'Escape') {
            this.inputOpen = false;
            consoleBox.style.display = 'none';
            input.blur();
        }
    });
}
    executeCommand(command) {
    const parts = command.trim().split(/\s+/);
    const action = parts[0].toLowerCase();

    const output = this.commandConsole.children[1];

    // Телепортация
    if (action === 'tp' || action === 'teleport') {
        if (parts.length !== 3) {
            output.textContent =
                'Ошибка: используйте tp X Y';

            return;
        }

        const x = Number(parts[1]);
        const y = Number(parts[2]);

        if (!Number.isFinite(x) || !Number.isFinite(y)) {
            output.textContent =
                'Ошибка: координаты должны быть числами.';

            return;
        }

        if (
            x < 70 ||
            x > this.worldWidth - 70 ||
            y < 100 ||
            y > this.worldHeight - 70
        ) {
            output.textContent =
                'Ошибка: координаты за пределами карты.';

            return;
        }

        this.submarine.setPosition(x, y);

        output.textContent =
            `Телепортация выполнена: X=${x}, Y=${y}`;

        return;
    }

    output.textContent = `Неизвестная команда: ${action}`;
}
    createJoystick() {
    this.joystick = {
        active: false,
        pointerId: null,
        x: 0,
        y: 0,
        maxDistance: 55
    };

    const base = this.add.circle(0, 0, 65, 0x071b29, 0.65);
    base.setStrokeStyle(3, 0x98734b, 0.8);

    const knob = this.add.circle(0, 0, 28, 0x65cbd5, 0.8);
    knob.setStrokeStyle(3, 0xc3e8e8, 0.8);

    this.joystick.base = base;
    this.joystick.knob = knob;

    this.joystick.container = this.add.container(0, 0, [base, knob]);

    this.joystick.container.setScrollFactor(0);
    this.joystick.container.setDepth(1000);

    this.joystick.base.setInteractive();
    
    this.joystick.base.setInteractive(
        new Phaser.Geom.Circle(0, 0, 70),
        Phaser.Geom.Circle.Contains
    );

    this.joystick.base.on('pointerdown', (pointer) => {
        if (this.joystick.active) return;

        this.joystick.active = true;
        this.joystick.pointerId = pointer.id;
        this.joystick.knob.setFillStyle(0x00ff00, 1);

        this.updateJoystick(pointer);
    });

    this.input.on('pointermove', (pointer) => {
        if (
            this.joystick.active &&
            pointer.id === this.joystick.pointerId
        ) {
            this.updateJoystick(pointer);
        }
    });

    this.input.on('pointerup', (pointer) => {
        if (pointer.id === this.joystick.pointerId) {
            this.resetJoystick();
        }
    });

    this.input.on('pointerupoutside', (pointer) => {
        if (pointer.id === this.joystick.pointerId) {
            this.resetJoystick();
        }
    });

    this.joystick.container.setVisible(false);

    if (this.sys.game.device.input.touch) {
        this.joystick.container.setVisible(true);
        this.positionJoystick();
    }

    this.scale.on('resize', () => {
        this.positionJoystick();
    });
}

positionJoystick() {
    const x = 105;
    const y = this.scale.height - 105;

    this.joystick.container.setPosition(x, y);
}

updateJoystick(pointer) {
    const joystick = this.joystick;

    const dx = pointer.x - joystick.container.x;
    const dy = pointer.y - joystick.container.y;

    const distance = Math.sqrt(dx * dx + dy * dy);
    const max = joystick.maxDistance;

    const ratio = Math.min(1, max / Math.max(distance, 0.001));

    joystick.x = (dx * ratio) / max;
    joystick.y = (dy * ratio) / max;

    joystick.knob.setPosition(dx * ratio, dy * ratio);
}

resetJoystick() {
    const joystick = this.joystick;

    joystick.active = false;
    joystick.pointerId = null;
    joystick.x = 0;
    joystick.y = 0;

    joystick.knob.setPosition(0, 0);
}

    createSeaweed() {
    const colors = [
        0x426f63,
        0x507d70,
        0x426b78,
        0x657e69
    ];

    for (let i = 0; i < 65; i++) {
        const x = Phaser.Math.Between(80, this.worldWidth - 80);
        const y = Phaser.Math.Between(250, this.worldHeight - 60);

        const plant = this.add.graphics();

        const color = Phaser.Utils.Array.GetRandom(colors);
        const height = Phaser.Math.Between(25, 65);
        const blades = Phaser.Math.Between(3, 5);

        plant.setPosition(x, y);
      
        plant.setDepth(-1);

        for (let b = 0; b < blades; b++) {
            const startX = Phaser.Math.Between(-8, 8);
            const direction = Phaser.Math.Between(-1, 1);
            const bladeHeight = height * Phaser.Math.FloatBetween(0.6, 1.2);

            plant.lineStyle(
                Phaser.Math.Between(2, 4),
                color,
                0.8
            );

            plant.beginPath();
            plant.moveTo(startX, 0);

            plant.lineTo(
                startX + direction * 5,
                -bladeHeight * 0.35
            );

            plant.lineTo(
                startX + direction * 12,
                -bladeHeight * 0.7
            );

            plant.lineTo(
                startX + direction * 16,
                -bladeHeight
            );

            plant.strokePath();

            plant.fillStyle(color, 0.9);
            plant.fillCircle(
                startX + direction * 16,
                -bladeHeight,
                2
            );
        }

        this.tweens.add({
            targets: plant,
            angle: Phaser.Math.Between(-4, 4),
            duration: Phaser.Math.Between(1800, 3000),
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut',
            delay: Phaser.Math.Between(0, 1500)
        });
    }
}
    createReefs() {
    const reefColors = [
    0xb86f62, // приглушённый коралловый
    0xb58a63, // песочный
    0x98758f, // пыльно-фиолетовый
    0x638f91, // морская бирюза
    0x718b70  // приглушённый зелёный
    ];

    for (let i = 0; i < 90; i++) {
        const x = Phaser.Math.Between(100, this.worldWidth - 100);
        const y = Phaser.Math.Between(150, this.worldHeight - 100);

        const reef = this.add.graphics();

        const color = Phaser.Utils.Array.GetRandom(reefColors);

        const size = Phaser.Math.Between(12, 28);

        // Основание коралла
        reef.fillStyle(0x263e48, 0.9);
        reef.fillEllipse(0, 8, size * 2.2, size * 0.8);

        // Ветви коралла
        reef.lineStyle(4, color, 0.8);

        reef.beginPath();
        reef.moveTo(0, 8);
        reef.lineTo(-size * 0.5, -size);
        reef.lineTo(-size * 0.8, -size * 1.5);
        reef.strokePath();

        reef.beginPath();
        reef.moveTo(0, 8);
        reef.lineTo(size * 0.5, -size * 1.2);
        reef.lineTo(size * 0.8, -size * 1.8);
        reef.strokePath();

        reef.beginPath();
        reef.moveTo(0, 8);
        reef.lineTo(0, -size * 1.8);
        reef.strokePath();

        // Маленькие округлые окончания
        reef.fillStyle(color, 0.8);
        reef.fillCircle(-size * 0.8, -size * 1.5, 4);
        reef.fillCircle(size * 0.8, -size * 1.8, 4);
        reef.fillCircle(0, -size * 1.8, 4);

        reef.setPosition(x, y);
    }       
    
}
    createRocks() {
    const rockColors = [
        0x182d3a,
        0x203744,
        0x263e49,
        0x304652
    ];

    for (let i = 0; i < 35; i++) {
        const x = Phaser.Math.Between(100, this.worldWidth - 100);
        const y = Phaser.Math.Between(180, this.worldHeight - 80);

        const rock = this.add.graphics();

        const size = Phaser.Math.Between(25, 55);

        // Тень под камнями
        rock.fillStyle(0x071722, 0.8);
        rock.fillEllipse(0, 8, size * 2.5, size * 0.8);

        // Основные камни
        for (let j = 0; j < Phaser.Math.Between(3, 6); j++) {
            const offsetX = Phaser.Math.Between(-size, size);
            const offsetY = Phaser.Math.Between(-size * 0.4, size * 0.2);

            const rockSize = Phaser.Math.Between(
                size * 0.35,
                size * 0.75
            );

            const color = Phaser.Utils.Array.GetRandom(rockColors);

            rock.fillStyle(color, 0.95);

            rock.fillPoints([
                { x: offsetX - rockSize, y: offsetY },
                { x: offsetX - rockSize * 0.6, y: offsetY - rockSize * 0.7 },
                { x: offsetX, y: offsetY - rockSize },
                { x: offsetX + rockSize * 0.7, y: offsetY - rockSize * 0.6 },
                { x: offsetX + rockSize, y: offsetY },
                { x: offsetX + rockSize * 0.5, y: offsetY + rockSize * 0.4 },
                { x: offsetX - rockSize * 0.5, y: offsetY + rockSize * 0.4 }
            ], true);
        }

        // Небольшие трещины
        rock.lineStyle(1, 0x52636a, 0.35);

        rock.beginPath();
        rock.moveTo(-size * 0.3, -size * 0.2);
        rock.lineTo(0, -size * 0.55);
        rock.lineTo(size * 0.15, -size * 0.2);
        rock.strokePath();

        rock.setPosition(x, y);
    }
}
    createPlankton() {
    const colors = [
        0x65dce8,
        0x73aaff,
        0x8be8d5,
        0x9c9bff
    ];

    for (let i = 0; i < 55; i++) {
        const x = Phaser.Math.Between(50, this.worldWidth - 50);
        const y = Phaser.Math.Between(100, this.worldHeight - 50);

        const size = Phaser.Math.FloatBetween(1.5, 3.5);
        const color = Phaser.Utils.Array.GetRandom(colors);

        const glow = this.add.circle(x, y, size, color, 0.65);

        glow.setBlendMode(Phaser.BlendModes.ADD);

        this.tweens.add({
            targets: glow,
            alpha: Phaser.Math.FloatBetween(0.1, 0.8),
            scale: Phaser.Math.FloatBetween(0.6, 1.8),
            duration: Phaser.Math.Between(1500, 3500),
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut',
            delay: Phaser.Math.Between(0, 2500)
        });
    }
}
    createJellyfish() {
    const colors = [
        0x65cbd5,
        0x789fd6,
        0x82c9bd,
        0x9b8bc9
    ];

    for (let i = 0; i < 12; i++) {
        const x = Phaser.Math.Between(150, this.worldWidth - 150);
        const y = Phaser.Math.Between(200, this.worldHeight - 200);

        const size = Phaser.Math.FloatBetween(0.7, 1.4);
        const color = Phaser.Utils.Array.GetRandom(colors);

        const jelly = this.add.container(x, y);

        const graphics = this.add.graphics();

        // Мягкое свечение
        const glow = this.add.circle(0, 0, 24 * size, color, 0.08);
        glow.setBlendMode(Phaser.BlendModes.ADD);

        // Купол медузы
        graphics.fillStyle(color, 0.65);
        graphics.fillEllipse(0, 0, 38 * size, 27 * size);

        // Нижняя часть купола
        graphics.lineStyle(2, color, 0.9);
        graphics.beginPath();
        graphics.moveTo(-19 * size, 0);
        graphics.lineTo(-13 * size, 9 * size);
        graphics.lineTo(0, 12 * size);
        graphics.lineTo(13 * size, 9 * size);
        graphics.lineTo(19 * size, 0);
        graphics.strokePath();

        // Щупальца
        for (let j = 0; j < 5; j++) {
            const startX = (j - 2) * 6 * size;
            const length = Phaser.Math.Between(20, 38) * size;

            graphics.lineStyle(1.5 * size, color, 0.65);

            graphics.beginPath();
            graphics.moveTo(startX, 9 * size);
            graphics.lineTo(startX - 3 * size, length * 0.5);
            graphics.lineTo(startX + 3 * size, length);
            graphics.strokePath();
        }

        // Светящиеся точки внутри купола
        graphics.fillStyle(0xd5ffff, 0.8);

        graphics.fillCircle(-7 * size, -2 * size, 1.5 * size);
        graphics.fillCircle(0, -5 * size, 1.5 * size);
        graphics.fillCircle(7 * size, -2 * size, 1.5 * size);

        jelly.add([glow, graphics]);

        jelly.setDepth(2);

        // Плавное движение
        this.tweens.add({
            targets: jelly,
            y: y - Phaser.Math.Between(25, 55),
            duration: Phaser.Math.Between(3000, 5500),
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut',
            delay: Phaser.Math.Between(0, 2500)
        });

        // Небольшое покачивание
        this.tweens.add({
            targets: jelly,
            angle: Phaser.Math.Between(-8, 8),
            duration: Phaser.Math.Between(2500, 4000),
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }
}
    createShipwreck() {
    // Положение корабля на карте
    const x = 2450;
    const y = 1550;

    const ship = this.add.container(x, y);
    const graphics = this.add.graphics();

    // Тень под кораблём
    graphics.fillStyle(0x020d17, 0.7);
    graphics.fillEllipse(0, 65, 430, 100);

    // Основной корпус
    graphics.fillStyle(0x493b32, 1);

    graphics.fillPoints([
        { x: -180, y: -15 },
        { x: 180, y: -15 },
        { x: 145, y: 45 },
        { x: 85, y: 75 },
        { x: -100, y: 75 },
        { x: -160, y: 40 }
    ], true);

    // Верхняя часть корпуса
    graphics.fillStyle(0x70513a, 1);

    graphics.fillPoints([
        { x: -170, y: -15 },
        { x: 170, y: -15 },
        { x: 135, y: 10 },
        { x: -145, y: 10 }
    ], true);

    // Деревянные доски
    graphics.lineStyle(3, 0x302a29, 0.9);

    for (let i = -130; i <= 130; i += 35) {
        graphics.beginPath();
        graphics.moveTo(i, 12);
        graphics.lineTo(i - 5, 65);
        graphics.strokePath();
    }

    // Первая мачта
    graphics.lineStyle(9, 0x493b32, 1);
    graphics.beginPath();
    graphics.moveTo(-65, -15);
    graphics.lineTo(-80, -195);
    graphics.strokePath();

    // Вторая сломанная мачта
    graphics.lineStyle(8, 0x493b32, 1);
    graphics.beginPath();
    graphics.moveTo(65, -15);
    graphics.lineTo(115, -125);
    graphics.lineTo(145, -155);
    graphics.strokePath();

    // Остатки парусов
    graphics.fillStyle(0x8c8270, 0.45);

    graphics.fillPoints([
        { x: -75, y: -65 },
        { x: -155, y: -115 },
        { x: -85, y: -175 }
    ], true);

    graphics.fillPoints([
        { x: 85, y: -65 },
        { x: 140, y: -105 },
        { x: 115, y: -125 }
    ], true);

    // Канаты
    graphics.lineStyle(2, 0x777064, 0.6);

    graphics.beginPath();
    graphics.moveTo(-80, -180);
    graphics.lineTo(100, -15);
    graphics.strokePath();

    graphics.beginPath();
    graphics.moveTo(115, -120);
    graphics.lineTo(-130, -15);
    graphics.strokePath();

    // Иллюминаторы
    for (let i = -100; i <= 100; i += 50) {
        graphics.fillStyle(0x071b27, 1);
        graphics.fillCircle(i, 32, 7);

        graphics.lineStyle(2, 0x8d7551, 0.8);
        graphics.strokeCircle(i, 32, 7);
    }

    // Разрушенные доски
    graphics.lineStyle(5, 0x493b32, 1);

    graphics.beginPath();
    graphics.moveTo(-140, 45);
    graphics.lineTo(-205, 70);
    graphics.strokePath();

    graphics.beginPath();
    graphics.moveTo(120, 48);
    graphics.lineTo(185, 75);
    graphics.strokePath();

    ship.add(graphics);

    ship.setDepth(3);

    // Лёгкое движение в воде
    this.tweens.add({
        targets: ship,
        angle: 1.5,
        duration: 5000,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
    });
}

    update(time, delta) {
    const dt = Math.min(delta / 1000, 0.05);

    let moveX = 0;
    let moveY = 0;

    // Горизонтальное управление
    if (this.keys.A.isDown || this.keys.LEFT.isDown) {
        moveX -= 1;
    }

    if (this.keys.D.isDown || this.keys.RIGHT.isDown) {
        moveX += 1;
    }

    // Вертикальное управление
    if (this.keys.W.isDown || this.keys.UP.isDown) {
        moveY -= 1;
    }

    if (this.keys.S.isDown || this.keys.DOWN.isDown) {
        moveY += 1;
    }
    // Виртуальный джойстик
    if (this.joystick) {
        moveX += this.joystick.x;
        moveY += this.joystick.y;
    }

    // Нормализация диагонального движения
    const length = Math.sqrt(
        moveX * moveX + moveY * moveY
    );

    if (length > 0) {
        moveX /= length;
        moveY /= length;

        // Движение
        const speed = 180;

        this.submarine.x += moveX * speed * dt;
        this.submarine.y += moveY * speed * dt;

        // Поворот Наутилуса по направлению движения
        const targetAngle = Math.atan2(moveY, moveX);

        let difference =
            targetAngle - this.submarine.rotation;

        difference = Math.atan2(
            Math.sin(difference),
            Math.cos(difference)
        );

        this.submarine.rotation += difference *
            Math.min(1, 8 * dt);
    }

    // Ограничение границ экрана
   this.submarine.x = Phaser.Math.Clamp(
    this.submarine.x,
    70,
    this.worldWidth - 70
);

this.submarine.y = Phaser.Math.Clamp(
    this.submarine.y,
    100,
    this.worldHeight - 70
);

    // Движение частиц
    for (const particle of this.particles) {
        particle.y -= 12 * dt;

        if (particle.y < 0) {
            particle.y = this.worldHeight;
        }
    }
  }
}

const config = {
    type: Phaser.AUTO,
    parent: 'app',

    width: 1280,
    height: 720,

    backgroundColor: '#031523',

    scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },

    scene: OceanScene
};

const game = new Phaser.Game(config);
new Phaser.Game(config);
