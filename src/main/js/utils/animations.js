// 動畫工具函數庫

class AnimationUtils {
    // 淡入動畫
    static fadeIn(element, duration = 500) {
        return new Promise((resolve) => {
            element.style.opacity = '0';
            element.style.display = 'block';
            
            let start = null;
            
            function animate(timestamp) {
                if (!start) start = timestamp;
                const progress = timestamp - start;
                const opacity = Math.min(progress / duration, 1);
                
                element.style.opacity = opacity;
                
                if (progress < duration) {
                    requestAnimationFrame(animate);
                } else {
                    resolve();
                }
            }
            
            requestAnimationFrame(animate);
        });
    }
    
    // 淡出動畫
    static fadeOut(element, duration = 500) {
        return new Promise((resolve) => {
            let start = null;
            const initialOpacity = parseFloat(getComputedStyle(element).opacity);
            
            function animate(timestamp) {
                if (!start) start = timestamp;
                const progress = timestamp - start;
                const opacity = initialOpacity - (progress / duration * initialOpacity);
                
                element.style.opacity = Math.max(opacity, 0);
                
                if (progress < duration) {
                    requestAnimationFrame(animate);
                } else {
                    element.style.display = 'none';
                    resolve();
                }
            }
            
            requestAnimationFrame(animate);
        });
    }
    
    // 滑入動畫
    static slideIn(element, direction = 'up', duration = 500) {
        return new Promise((resolve) => {
            const directions = {
                up: { from: 'translateY(50px)', to: 'translateY(0)' },
                down: { from: 'translateY(-50px)', to: 'translateY(0)' },
                left: { from: 'translateX(50px)', to: 'translateX(0)' },
                right: { from: 'translateX(-50px)', to: 'translateX(0)' }
            };
            
            element.style.transform = directions[direction].from;
            element.style.opacity = '0';
            element.style.display = 'block';
            
            let start = null;
            
            function animate(timestamp) {
                if (!start) start = timestamp;
                const progress = Math.min((timestamp - start) / duration, 1);
                
                element.style.opacity = progress;
                element.style.transform = `${directions[direction].from.replace(/[\d.-]+/, 
                    (50 * (1 - progress)).toString())}`;
                
                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    element.style.transform = directions[direction].to;
                    resolve();
                }
            }
            
            requestAnimationFrame(animate);
        });
    }
    
    // 縮放動畫
    static scale(element, fromScale = 0, toScale = 1, duration = 500) {
        return new Promise((resolve) => {
            element.style.transform = `scale(${fromScale})`;
            element.style.display = 'block';
            
            let start = null;
            
            function animate(timestamp) {
                if (!start) start = timestamp;
                const progress = Math.min((timestamp - start) / duration, 1);
                const currentScale = fromScale + (toScale - fromScale) * progress;
                
                element.style.transform = `scale(${currentScale})`;
                element.style.opacity = progress;
                
                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    resolve();
                }
            }
            
            requestAnimationFrame(animate);
        });
    }
    
    // 旋轉翻牌動畫
    static flipCard(element, axis = 'Y', duration = 800) {
        return new Promise((resolve) => {
            let start = null;
            
            function animate(timestamp) {
                if (!start) start = timestamp;
                const progress = Math.min((timestamp - start) / duration, 1);
                const rotation = 180 * progress;
                
                element.style.transform = `rotate${axis}(${rotation}deg)`;
                
                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    element.classList.add('flipped');
                    resolve();
                }
            }
            
            requestAnimationFrame(animate);
        });
    }
    
    // 打字機效果
    static typeWriter(element, text, speed = 50) {
        return new Promise((resolve) => {
            element.textContent = '';
            let i = 0;
            
            function type() {
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                } else {
                    resolve();
                }
            }
            
            type();
        });
    }
    
    // 發光效果
    static glow(element, color = '#d4af37', duration = 1000) {
        return new Promise((resolve) => {
            const originalBoxShadow = element.style.boxShadow;
            
            let start = null;
            
            function animate(timestamp) {
                if (!start) start = timestamp;
                const progress = (timestamp - start) / duration;
                const intensity = Math.sin(progress * Math.PI * 2) * 0.5 + 0.5;
                
                element.style.boxShadow = `0 0 ${20 + intensity * 30}px ${color}`;
                
                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    element.style.boxShadow = originalBoxShadow;
                    resolve();
                }
            }
            
            requestAnimationFrame(animate);
        });
    }
    
    // 粒子效果（簡化版）
    static createParticles(element, count = 20) {
        const particles = [];
        const rect = element.getBoundingClientRect();
        
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                background: #d4af37;
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                left: ${rect.left + rect.width / 2}px;
                top: ${rect.top + rect.height / 2}px;
            `;
            
            document.body.appendChild(particle);
            particles.push(particle);
            
            // 動畫粒子
            const angle = (i / count) * Math.PI * 2;
            const velocity = 2 + Math.random() * 3;
            const lifetime = 1000 + Math.random() * 1000;
            
            let startTime = null;
            
            function animateParticle(timestamp) {
                if (!startTime) startTime = timestamp;
                const elapsed = timestamp - startTime;
                const progress = elapsed / lifetime;
                
                if (progress < 1) {
                    const distance = velocity * elapsed / 16.67; // 60fps
                    const x = rect.left + rect.width / 2 + Math.cos(angle) * distance;
                    const y = rect.top + rect.height / 2 + Math.sin(angle) * distance;
                    
                    particle.style.left = x + 'px';
                    particle.style.top = y + 'px';
                    particle.style.opacity = 1 - progress;
                    
                    requestAnimationFrame(animateParticle);
                } else {
                    document.body.removeChild(particle);
                }
            }
            
            requestAnimationFrame(animateParticle);
        }
    }
    
    // 震動效果
    static shake(element, intensity = 10, duration = 500) {
        return new Promise((resolve) => {
            const originalTransform = element.style.transform;
            let start = null;
            
            function animate(timestamp) {
                if (!start) start = timestamp;
                const elapsed = timestamp - start;
                const progress = elapsed / duration;
                
                if (progress < 1) {
                    const x = (Math.random() - 0.5) * intensity * (1 - progress);
                    const y = (Math.random() - 0.5) * intensity * (1 - progress);
                    
                    element.style.transform = `${originalTransform} translate(${x}px, ${y}px)`;
                    requestAnimationFrame(animate);
                } else {
                    element.style.transform = originalTransform;
                    resolve();
                }
            }
            
            requestAnimationFrame(animate);
        });
    }
}

// 緩動函數
class Easing {
    static easeInOut(t) {
        return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    }
    
    static easeOut(t) {
        return 1 - Math.pow(1 - t, 3);
    }
    
    static easeIn(t) {
        return t * t * t;
    }
    
    static bounce(t) {
        if (t < 1 / 2.75) {
            return 7.5625 * t * t;
        } else if (t < 2 / 2.75) {
            return 7.5625 * (t -= 1.5 / 2.75) * t + 0.75;
        } else if (t < 2.5 / 2.75) {
            return 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375;
        } else {
            return 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
        }
    }
}

// 導出供其他模組使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AnimationUtils, Easing };
}