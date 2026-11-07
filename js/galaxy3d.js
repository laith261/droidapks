/**
 * DroidApks - Interactive 3D Spatial App Galaxy (Three.js with CSS 3D Fallback)
 * Renders real 3D orbiting app satellites with inertia dragging,
 * raycasting hover/click, and direct app spotlight integration.
 */

class AppGalaxy3D {
    constructor(canvasContainer, appsData, onSelectApp) {
        this.container = canvasContainer;
        this.apps = appsData || [];
        this.onSelectApp = onSelectApp;

        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.orbitGroup = null;
        this.coreMesh = null;
        this.appNodes = [];
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2(-999, -999);

        // Interaction state
        this.isDragging = false;
        this.prevMousePos = { x: 0, y: 0 };
        this.targetRotation = { x: 0.38, y: 0 };
        this.currentRotation = { x: 0.38, y: 0 };
        this.autoRotateSpeed = 0.0035;
        this.isPaused = false;

        this.init();
    }

    init() {
        if (!this.container) return;

        // Ensure container has clear dimensions
        const width = this.container.clientWidth || window.innerWidth || 800;
        const height = this.container.clientHeight || 580;

        // Try initializing Three.js WebGL
        try {
            // 1. Scene & Camera
            this.scene = new THREE.Scene();
            this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
            this.camera.position.set(0, 15, 58);
            this.camera.lookAt(0, -2.5, 0);

            // 2. Renderer
            this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'default' });
            this.renderer.setSize(width, height);
            this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
            this.container.innerHTML = '';
            this.container.appendChild(this.renderer.domElement);

            // 3. Lighting
            const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
            this.scene.add(ambientLight);

            const pointLight = new THREE.PointLight(0x6366f1, 2.5, 100);
            pointLight.position.set(0, 10, 15);
            this.scene.add(pointLight);

            const greenLight = new THREE.PointLight(0x10b981, 2.0, 80);
            greenLight.position.set(0, -10, -5);
            this.scene.add(greenLight);

            // 4. Orbit Master Group
            this.orbitGroup = new THREE.Group();
            this.scene.add(this.orbitGroup);

            // 5. Central Core
            this.buildCenterCore();

            // 6. Ambient Particle Field
            this.buildStarfield();

            // 8. 3D App Satellite Cards
            this.buildAppSatellites();

            // 9. Event Listeners
            this.bindEvents();

            // 10. Start Loop
            this.animate();
        } catch (e) {
            console.warn('WebGL initialization failed, rendering CSS 3D fallback:', e);
            this.renderCSS3DFallback();
        }
    }

    buildCenterCore() {
        // Inner glowing core
        const coreGeo = new THREE.SphereGeometry(3.6, 32, 32);
        const coreMat = new THREE.MeshStandardMaterial({
            color: 0x10b981,
            emissive: 0x059669,
            emissiveIntensity: 0.8,
            roughness: 0.2,
            metalness: 0.8
        });
        this.coreMesh = new THREE.Mesh(coreGeo, coreMat);
        this.scene.add(this.coreMesh);

        // Holographic wireframe halo around the core
        const haloGeo = new THREE.IcosahedronGeometry(4.6, 1);
        const haloMat = new THREE.MeshBasicMaterial({
            color: 0x6366f1,
            wireframe: true,
            transparent: true,
            opacity: 0.4
        });
        this.haloMesh = new THREE.Mesh(haloGeo, haloMat);
        this.scene.add(this.haloMesh);

        // Outer pulse ring
        const ringGeo = new THREE.RingGeometry(5.2, 5.6, 64);
        const ringMat = new THREE.MeshBasicMaterial({
            color: 0x10b981,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.5
        });
        this.pulseRing = new THREE.Mesh(ringGeo, ringMat);
        this.pulseRing.rotation.x = Math.PI / 2;
        this.scene.add(this.pulseRing);
    }

    buildStarfield() {
        const starGeo = new THREE.BufferGeometry();
        const starCount = 450;
        const positions = new Float32Array(starCount * 3);
        const colors = new Float32Array(starCount * 3);

        const colorPalette = [
            new THREE.Color(0x818cf8), // soft indigo
            new THREE.Color(0x38bdf8), // cyan / sky
            new THREE.Color(0x34d399), // emerald / mint
            new THREE.Color(0xffffff)  // crisp white
        ];

        // Ensure all stars are positioned strictly behind the entire orbit system (orbit radius = 22)
        for (let i = 0; i < starCount; i++) {
            const idx = i * 3;
            positions[idx] = (Math.random() - 0.5) * 240;
            positions[idx + 1] = (Math.random() - 0.5) * 160;
            // Z strictly behind all orbits: from -35 to -145
            positions[idx + 2] = -35 - Math.random() * 110;

            const c = colorPalette[Math.floor(Math.random() * colorPalette.length)];
            colors[idx] = c.r;
            colors[idx + 1] = c.g;
            colors[idx + 2] = c.b;
        }

        starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const starMat = new THREE.PointsMaterial({
            size: 1.4,
            vertexColors: true,
            transparent: true,
            opacity: 0.75,
            depthWrite: false
        });

        this.stars = new THREE.Points(starGeo, starMat);
        this.scene.add(this.stars);
    }

    buildAppSatellites() {
        const count = this.apps.length;
        const radius = 24.5;

        this.apps.forEach((app, i) => {
            const angle = (i / count) * Math.PI * 2;
            const x = Math.cos(angle) * radius;
            const z = Math.sin(angle) * radius;
            const y = Math.sin(angle * 2) * 1.5;

            const nodeGroup = new THREE.Group();
            nodeGroup.position.set(x, y, z);
            nodeGroup.userData = { 
                app, 
                index: i, 
                initialY: y,
                currentScale: 1.0,
                targetScale: 1.0
            };

            // Create canvas texture with icon & title
            const texture = this.createAppCardTexture(app);
            const planeGeo = new THREE.PlaneGeometry(6.6, 7.8);
            const planeMat = new THREE.MeshBasicMaterial({
                map: texture,
                transparent: true,
                side: THREE.DoubleSide,
                depthWrite: true,
                alphaTest: 0.05
            });

            const cardMesh = new THREE.Mesh(planeGeo, planeMat);
            cardMesh.userData = { app, index: i };
            nodeGroup.add(cardMesh);

            this.orbitGroup.add(nodeGroup);
            this.appNodes.push({ group: nodeGroup, mesh: cardMesh, app });
        });
    }

    createAppCardTexture(app) {
        const canvas = document.createElement('canvas');
        canvas.width = 300;
        canvas.height = 360;
        const ctx = canvas.getContext('2d');

        // Draw initial card placeholder immediately
        const renderCard = (imgLoaded) => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Card background
            ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
            this.roundRect(ctx, 8, 8, 284, 344, 28);
            ctx.fill();

            // Card border with accent
            ctx.strokeStyle = app.accent_color || '#10b981';
            ctx.lineWidth = 4;
            ctx.stroke();

            // Draw app icon or placeholder
            if (imgLoaded) {
                ctx.save();
                this.roundRect(ctx, 55, 30, 190, 190, 36);
                ctx.clip();
                ctx.drawImage(imgLoaded, 55, 30, 190, 190);
                ctx.restore();
            } else {
                ctx.fillStyle = app.accent_color || '#10b981';
                this.roundRect(ctx, 55, 30, 190, 190, 36);
                ctx.fill();
            }

            // App Title (auto-scales font size for longer titles to prevent clipping)
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 24px "Plus Jakarta Sans", sans-serif';
            let titleMetrics = ctx.measureText(app.title);
            if (titleMetrics.width > 240) {
                ctx.font = 'bold 19px "Plus Jakarta Sans", sans-serif';
                titleMetrics = ctx.measureText(app.title);
                if (titleMetrics.width > 240) {
                    ctx.font = 'bold 16px "Plus Jakarta Sans", sans-serif';
                }
            }
            ctx.textAlign = 'center';
            ctx.fillText(app.title, 150, 272);

            // App Category Pill
            ctx.fillStyle = app.accent_color || '#10b981';
            ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
            ctx.fillText(app.category.toUpperCase(), 150, 310);
        };

        renderCard(null);

        const texture = new THREE.CanvasTexture(canvas);

        // Load real icon
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = app.icon;
        img.onload = () => {
            renderCard(img);
            texture.needsUpdate = true;
        };

        return texture;
    }

    roundRect(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + w, y, x + w, y + h, r);
        ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r);
        ctx.arcTo(x, y, x + w, y, r);
        ctx.closePath();
    }

    bindEvents() {
        const dom = this.renderer.domElement;
        this.dragDistance = 0;

        dom.addEventListener('pointerdown', (e) => {
            this.isDragging = true;
            this.isPaused = true;
            this.dragDistance = 0;
            this.prevMousePos = { x: e.clientX, y: e.clientY };
        });

        window.addEventListener('pointermove', (e) => {
            const rect = dom.getBoundingClientRect();
            this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

            if (this.isDragging) {
                const deltaX = e.clientX - this.prevMousePos.x;
                const deltaY = e.clientY - this.prevMousePos.y;
                this.dragDistance += Math.hypot(deltaX, deltaY);

                this.targetRotation.y += deltaX * 0.008;
                this.targetRotation.x = Math.max(-0.6, Math.min(0.6, this.targetRotation.x + deltaY * 0.005));

                this.prevMousePos = { x: e.clientX, y: e.clientY };
            }
        });

        window.addEventListener('pointerup', () => {
            this.isDragging = false;
            setTimeout(() => { this.isPaused = false; }, 2000);
        });

        dom.addEventListener('click', (e) => {
            // If user was dragging to rotate the galaxy, do not treat as a card click
            if (this.dragDistance > 8) {
                return;
            }
            const rect = dom.getBoundingClientRect();
            this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

            this.raycaster.setFromCamera(this.mouse, this.camera);
            const meshes = this.appNodes.map(n => n.mesh);
            const intersects = this.raycaster.intersectObjects(meshes);

            if (intersects.length > 0) {
                const hit = intersects[0];
                const selectedApp = hit.object.userData.app;

                // Accurately project 3D card bounding position to 2D screen coordinates
                let sourceRect = null;
                try {
                    const centerPos = new THREE.Vector3();
                    hit.object.getWorldPosition(centerPos);
                    const centerProj = centerPos.clone().project(this.camera);

                    const nodeScale = (hit.object.parent && hit.object.parent.scale) ? hit.object.parent.scale.x : 1;
                    const halfW = 3.3 * nodeScale;
                    const halfH = 3.9 * nodeScale;

                    const rightVec = new THREE.Vector3(1, 0, 0).applyQuaternion(this.camera.quaternion).multiplyScalar(halfW);
                    const upVec = new THREE.Vector3(0, 1, 0).applyQuaternion(this.camera.quaternion).multiplyScalar(halfH);
                    const cornerProj = centerPos.clone().add(rightVec).add(upVec).project(this.camera);

                    const canvasRect = dom.getBoundingClientRect();
                    const centerX = ((centerProj.x + 1) / 2) * canvasRect.width + canvasRect.left;
                    const centerY = ((-centerProj.y + 1) / 2) * canvasRect.height + canvasRect.top;

                    const cornerX = ((cornerProj.x + 1) / 2) * canvasRect.width + canvasRect.left;
                    const cornerY = ((-cornerProj.y + 1) / 2) * canvasRect.height + canvasRect.top;

                    const cardWidth = Math.max(76, Math.abs(cornerX - centerX) * 2);
                    const cardHeight = Math.max(90, Math.abs(cornerY - centerY) * 2);

                    sourceRect = {
                        left: centerX - cardWidth / 2,
                        top: centerY - cardHeight / 2,
                        width: cardWidth,
                        height: cardHeight
                    };
                } catch (err) {
                    sourceRect = {
                        left: e.clientX - 45,
                        top: e.clientY - 45,
                        width: 90,
                        height: 90
                    };
                }

                if (selectedApp && this.onSelectApp) {
                    this.onSelectApp(selectedApp, sourceRect);
                }
            }
        });

        dom.addEventListener('pointerleave', () => {
            this.mouse.x = -9999;
            this.mouse.y = -9999;
            document.body.style.cursor = 'default';
        });

        window.addEventListener('resize', () => this.onResize());
    }

    onResize() {
        if (!this.container || !this.renderer || !this.camera) return;
        const width = this.container.clientWidth || window.innerWidth || 800;
        const height = this.container.clientHeight || 580;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        if (!this.isPaused) {
            this.targetRotation.y += this.autoRotateSpeed;
        }

        this.currentRotation.x += (this.targetRotation.x - this.currentRotation.x) * 0.08;
        this.currentRotation.y += (this.targetRotation.y - this.currentRotation.y) * 0.08;

        this.orbitGroup.rotation.x = this.currentRotation.x;
        this.orbitGroup.rotation.y = this.currentRotation.y;

        if (this.coreMesh) this.coreMesh.rotation.y += 0.01;
        if (this.haloMesh) {
            this.haloMesh.rotation.x -= 0.008;
            this.haloMesh.rotation.y += 0.006;
        }
        if (this.pulseRing) this.pulseRing.rotation.z += 0.005;
        if (this.stars) this.stars.rotation.z += 0.0003;

        const time = performance.now() * 0.0015;
        const invOrbitQuat = this.orbitGroup.quaternion.clone().invert();

        this.appNodes.forEach((node, i) => {
            // Billboarding: mathematically cancel orbit rotation so cards strictly face the camera/user
            node.group.quaternion.copy(invOrbitQuat).multiply(this.camera.quaternion);
            node.group.position.y = node.group.userData.initialY + Math.sin(time + i) * 0.6;
        });

        // Hover raycasting with smooth lerping
        this.raycaster.setFromCamera(this.mouse, this.camera);
        const meshes = this.appNodes.map(n => n.mesh);
        const intersects = this.raycaster.intersectObjects(meshes);

        let hitMesh = null;
        if (intersects.length > 0) {
            hitMesh = intersects[0].object;
            document.body.style.cursor = 'pointer';
        } else {
            document.body.style.cursor = 'default';
        }

        this.appNodes.forEach(node => {
            const isHovered = (node.mesh === hitMesh);
            node.group.userData.targetScale = isHovered ? 1.25 : 1.0;

            // Ultra-smooth spring lerp transition (smooth 60fps easing)
            const ud = node.group.userData;
            ud.currentScale += (ud.targetScale - ud.currentScale) * 0.12;

            const s = ud.currentScale;
            node.group.scale.set(s, s, s);
        });

        this.renderer.render(this.scene, this.camera);
    }

    renderCSS3DFallback() {
        this.container.innerHTML = `
            <div class="css-orbit-fallback" style="position: relative; width: 100%; height: 500px; display: flex; align-items: center; justify-content: center;">
                <div class="orbit-center" style="width: 80px; height: 80px; border-radius: 50%; background: radial-gradient(circle, #10B981, #047857); box-shadow: 0 0 40px #10B981; display: flex; align-items: center; justify-content: center;">
                    <img src="assets/images/logo.png" style="width: 50px; height: 50px; border-radius: 12px;">
                </div>
                <div class="orbit-satellites" style="position: absolute; width: 100%; height: 100%; pointer-events: none;">
                    ${this.apps.map((app, i) => {
                        const angle = (i / this.apps.length) * 360;
                        return `
                            <button onclick="window.AppGalaxySelect && window.AppGalaxySelect('${app.title}', this)" class="css-satellite-btn" style="pointer-events: auto; position: absolute; left: 50%; top: 50%; transform: rotate(${angle}deg) translate(180px) rotate(-${angle}deg); background: rgba(15,23,42,0.9); border: 2px solid ${app.accent_color || '#10b981'}; border-radius: 16px; padding: 8px; cursor: pointer; box-shadow: 0 10px 25px rgba(0,0,0,0.5); transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease;">
                                <img src="${app.icon}" style="width: 52px; height: 52px; border-radius: 12px; display: block; transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);">
                            </button>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
        window.AppGalaxySelect = (appName, btnEl) => {
            const found = this.apps.find(a => a.title === appName);
            const sourceRect = btnEl ? btnEl.getBoundingClientRect() : null;
            if (found && this.onSelectApp) this.onSelectApp(found, sourceRect);
        };
    }
}
