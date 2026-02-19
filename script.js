// ===== KONFİQURASİYA =====
const ADMIN_CODE = 'OzanAdmin2026'; // Admin kodu

// ===== YARDIMÇI FUNKSİYALAR =====

// LocalStorage-dan məlumat götürmək
function getData(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
}

// LocalStorage-a məlumat yazmaq
function setData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

// Tarix formatı
function getFormattedDate() {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `${day}.${month}.${year} ${hours}:${minutes}`;
}

// ===== İSTİFADƏÇİ GİRİŞİ =====

// Hazırkı istifadəçini yoxlama
function checkCurrentUser() {
    const user = getData('currentUser');
    if (user) {
        // İstifadəçi məlumatlarını göstər
        const userInfo = document.getElementById('userInfo');
        const welcomeMessage = document.getElementById('welcomeMessage');
        
        if (userInfo && welcomeMessage) {
            welcomeMessage.textContent = user.isAdmin ? 
                `👑 Xoş gəldiniz, ${user.name} (Admin)` : 
                `Xoş gəldiniz, ${user.name}`;
            userInfo.style.display = 'flex';
        }

        // Mesaj formu göstər
        const messageForm = document.getElementById('messageForm');
        const loginPrompt = document.getElementById('loginPrompt');
        if (messageForm && loginPrompt) {
            messageForm.style.display = 'block';
            loginPrompt.style.display = 'none';
        }

        // Admin səhifəsində admin məlumatlarını göstər
        const adminWelcome = document.getElementById('adminWelcome');
        if (adminWelcome) {
            adminWelcome.textContent = `${user.name}`;
        }

        // Admin olmayan şəxslər admin səhifəsinə girə bilməz
        if (window.location.pathname.includes('admin.html') && !user.isAdmin) {
            alert('Bu səhifəyə yalnız adminlər daxil ola bilər!');
            window.location.href = 'index.html';
        }
    } else {
        // Admin səhifəsinə giriş yoxdursa ana səhifəyə yönləndir
        if (window.location.pathname.includes('admin.html')) {
            alert('Əvvəlcə daxil olmalısınız!');
            window.location.href = 'login.html';
        }
    }
}

// İstifadəçi girişi
function userLogin() {
    const name = document.getElementById('userName').value.trim();
    const password = document.getElementById('userPassword').value.trim();

    if (!name || !password) {
        alert('Xahiş edirik bütün xanaları doldurun!');
        return;
    }

    // İstifadəçi məlumatlarını saxla
    const user = {
        name: name,
        password: password,
        isAdmin: false
    };

    setData('currentUser', user);
    alert('Uğurla daxil oldunuz!');
    window.location.href = 'index.html';
}

// Admin girişi
function adminLogin() {
    const name = document.getElementById('adminName').value.trim();
    const code = document.getElementById('adminCode').value.trim();

    if (!name || !code) {
        alert('Xahiş edirik bütün xanaları doldurun!');
        return;
    }

    if (code !== ADMIN_CODE) {
        alert('Admin kodu yanlışdır!');
        return;
    }

    // Admin məlumatlarını saxla
    const admin = {
        name: name,
        isAdmin: true
    };

    setData('currentUser', admin);
    alert('Admin olaraq daxil oldunuz!');
    window.location.href = 'admin.html';
}

// Çıxış
function logout() {
    localStorage.removeItem('currentUser');
    alert('Çıxış etdiniz!');
    window.location.href = 'index.html';
}

// Login formları arasında keçid
function showAdminLogin() {
    document.getElementById('userLoginForm').style.display = 'none';
    document.getElementById('adminLoginForm').style.display = 'block';
}

function showUserLogin() {
    document.getElementById('adminLoginForm').style.display = 'none';
    document.getElementById('userLoginForm').style.display = 'block';
}

// ===== PAYLAŞIMLAR =====

// Paylaşım əlavə et (Admin)
function addPost() {
    const user = getData('currentUser');
    if (!user || !user.isAdmin) {
        alert('Bu əməliyyatı yalnız adminlər edə bilər!');
        return;
    }

    const category = document.getElementById('postCategory').value;
    const title = document.getElementById('postTitle').value.trim();
    const content = document.getElementById('postContent').value.trim();
    const image = document.getElementById('postImage').value.trim();
    const video = document.getElementById('postVideo').value.trim();

    if (!title || !content) {
        alert('Başlıq və mətn mütləqdir!');
        return;
    }

    const post = {
        id: Date.now(),
        category: category,
        title: title,
        content: content,
        image: image,
        video: video,
        date: getFormattedDate()
    };

    // Paylaşımları götür
    let posts = getData('posts') || [];
    posts.push(post);
    setData('posts', posts);

    alert('Paylaşım uğurla əlavə edildi!');
    
    // Formu təmizlə
    document.getElementById('postTitle').value = '';
    document.getElementById('postContent').value = '';
    document.getElementById('postImage').value = '';
    document.getElementById('postVideo').value = '';
}

// Paylaşımları yüklə
function loadPosts() {
    const posts = getData('posts') || [];
    const user = getData('currentUser');
    
    // Kateqoriyalara görə ayır
    const melumatlar = posts.filter(p => p.category === 'melumat');
    const xeberler = posts.filter(p => p.category === 'xeber');

    // Məlumatlar
    const melumatlarGrid = document.getElementById('melumatlarGrid');
    if (melumatlarGrid) {
        if (melumatlar.length === 0) {
            melumatlarGrid.innerHTML = '<p style="text-align:center; color: #999;">Hələ məlumat paylaşılmayıb.</p>';
        } else {
            melumatlarGrid.innerHTML = melumatlar.map(post => createPostCard(post, user)).join('');
        }
    }

    // Xəbərlər
    const xeberlerGrid = document.getElementById('xeberlerGrid');
    if (xeberlerGrid) {
        if (xeberler.length === 0) {
            xeberlerGrid.innerHTML = '<p style="text-align:center; color: #999;">Hələ xəbər paylaşılmayıb.</p>';
        } else {
            xeberlerGrid.innerHTML = xeberler.map(post => createPostCard(post, user)).join('');
        }
    }
}

// Paylaşım kartı yaratmaq
function createPostCard(post, user) {
    const deleteBtn = user && user.isAdmin ? 
        `<button class="delete-btn" onclick="deletePost(${post.id})">Sil</button>` : '';

    const imageHTML = post.image ? 
        `<img src="${post.image}" alt="${post.title}" class="post-image">` : '';
    
    const videoHTML = post.video ? 
        `<iframe src="${post.video}" class="post-video" frameborder="0" allowfullscreen></iframe>` : '';

    return `
        <div class="post-card">
            ${imageHTML}
            ${videoHTML}
            <div class="post-content">
                <h3 class="post-title">${post.title}</h3>
                <p class="post-text">${post.content}</p>
                <div class="post-footer">
                    <span>${post.date}</span>
                    ${deleteBtn}
                </div>
            </div>
        </div>
    `;
}

// Paylaşımı sil
function deletePost(id) {
    if (!confirm('Bu paylaşımı silmək istədiyinizə əminsiniz?')) {
        return;
    }

    let posts = getData('posts') || [];
    posts = posts.filter(p => p.id !== id);
    setData('posts', posts);
    
    loadPosts();
    alert('Paylaşım silindi!');
}

// ===== MƏNBƏLƏR =====

// Mənbə əlavə et
function addResource() {
    const user = getData('currentUser');
    if (!user || !user.isAdmin) {
        alert('Bu əməliyyatı yalnız adminlər edə bilər!');
        return;
    }

    const type = document.getElementById('resourceType').value;
    const title = document.getElementById('resourceTitle').value.trim();
    const link = document.getElementById('resourceLink').value.trim();

    if (!title || !link) {
        alert('Başlıq və link mütləqdir!');
        return;
    }

    const resource = {
        id: Date.now(),
        type: type,
        title: title,
        link: link
    };

    let resources = getData('resources') || [];
    resources.push(resource);
    setData('resources', resources);

    alert('Mənbə uğurla əlavə edildi!');
    
    // Formu təmizlə
    document.getElementById('resourceTitle').value = '';
    document.getElementById('resourceLink').value = '';
}

// Mənbələri yüklə
function loadResources() {
    const resources = getData('resources') || [];
    const user = getData('currentUser');
    const menbelerList = document.getElementById('menbelerList');

    if (!menbelerList) return;

    if (resources.length === 0) {
        menbelerList.innerHTML = '<p style="text-align:center; color: #999;">Hələ mənbə əlavə edilməyib.</p>';
        return;
    }

    menbelerList.innerHTML = resources.map(resource => {
        const icon = resource.type === 'pdf' ? '📄' : 
                     resource.type === 'film' ? '🎬' : '🔗';
        
        const deleteBtn = user && user.isAdmin ? 
            `<button class="delete-btn" onclick="deleteResource(${resource.id})">Sil</button>` : '';

        return `
            <div class="resource-item">
                <div class="resource-info">
                    <h3>${icon} ${resource.title}</h3>
                </div>
                <div>
                    <a href="${resource.link}" target="_blank" class="resource-link">Aç</a>
                    ${deleteBtn}
                </div>
            </div>
        `;
    }).join('');
}

// Mənbə sil
function deleteResource(id) {
    if (!confirm('Bu mənbəni silmək istədiyinizə əminsiniz?')) {
        return;
    }

    let resources = getData('resources') || [];
    resources = resources.filter(r => r.id !== id);
    setData('resources', resources);
    
    loadResources();
    alert('Mənbə silindi!');
}

// ===== MESAJLAR =====

// Simvol sayğacı
const userMessageInput = document.getElementById('userMessage');
if (userMessageInput) {
    userMessageInput.addEventListener('input', function() {
        const charCount = document.getElementById('charCount');
        if (charCount) {
            charCount.textContent = this.value.length;
        }
    });
}

// Mesaj göndər
function sendMessage() {
    const user = getData('currentUser');
    if (!user) {
        alert('Mesaj göndərmək üçün daxil olmalısınız!');
        return;
    }

    const messageText = document.getElementById('userMessage').value.trim();
    
    if (!messageText) {
        alert('Mesaj boş ola bilməz!');
        return;
    }

    if (messageText.length > 500) {
        alert('Mesaj maksimum 500 simvol ola bilər!');
        return;
    }

    const message = {
        id: Date.now(),
        text: messageText,
        date: getFormattedDate()
    };

    let messages = getData('messages') || [];
    messages.unshift(message); // Yeni mesajı əvvələ əlavə et
    setData('messages', messages);

    // Formu təmizlə
    document.getElementById('userMessage').value = '';
    document.getElementById('charCount').textContent = '0';

    loadMessages();
    alert('Mesajınız göndərildi!');
}

// Mesajları yüklə
function loadMessages() {
    const messages = getData('messages') || [];
    const user = getData('currentUser');
    const messagesList = document.getElementById('messagesList');

    if (!messagesList) return;

    if (messages.length === 0) {
        messagesList.innerHTML = '<p style="text-align:center; color: #999;">Hələ mesaj yoxdur.</p>';
        return;
    }

    messagesList.innerHTML = messages.map(message => {
        const deleteBtn = user && user.isAdmin ? 
            `<button class="delete-btn" onclick="deleteMessage(${message.id})">Sil</button>` : '';

        return `
            <div class="message-card">
                <p class="message-text">${message.text}</p>
                <div class="message-footer">
                    <span>${message.date}</span>
                    ${deleteBtn}
                </div>
            </div>
        `;
    }).join('');
}

// Mesaj sil
function deleteMessage(id) {
    if (!confirm('Bu mesajı silmək istədiyinizə əminsiniz?')) {
        return;
    }

    let messages = getData('messages') || [];
    messages = messages.filter(m => m.id !== id);
    setData('messages', messages);
    
    loadMessages();
    // Admin paneldə də yenilə
    if (window.location.pathname.includes('admin.html')) {
        loadAdminMessages();
    }
    alert('Mesaj silindi!');
}

// ===== ADMİN PANEL =====

// Admin menyu naviqasiyası
document.addEventListener('DOMContentLoaded', function() {
    const adminLinks = document.querySelectorAll('.admin-menu a');
    
    adminLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Aktiv sinfi sil
            adminLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Bütün bölmələri gizlət
            document.querySelectorAll('.admin-section').forEach(section => {
                section.style.display = 'none';
            });
            
            // Seçilmiş bölməni göstər
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.style.display = 'block';
            }
        });
    });
});

// Paylaşımları idarə et
function showPosts(category) {
    const posts = getData('posts') || [];
    const filteredPosts = category ? posts.filter(p => p.category === category) : posts;
    const managePosts = document.getElementById('managePosts');
    
    // Tab düymələrini yenilə
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    if (filteredPosts.length === 0) {
        managePosts.innerHTML = '<p style="text-align:center; color: #999;">Bu kateqoriyada paylaşım yoxdur.</p>';
        return;
    }

    managePosts.innerHTML = filteredPosts.map(post => `
        <div class="post-card">
            ${post.image ? `<img src="${post.image}" class="post-image" alt="${post.title}">` : ''}
            ${post.video ? `<iframe src="${post.video}" class="post-video" frameborder="0"></iframe>` : ''}
            <div class="post-content">
                <h3 class="post-title">${post.title}</h3>
                <p class="post-text">${post.content}</p>
                <div class="post-footer">
                    <span>${post.date}</span>
                    <button class="delete-btn" onclick="deletePost(${post.id}); showPosts('${category}')">Sil</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Admin paneldə mesajları yüklə
function loadAdminMessages() {
    const messages = getData('messages') || [];
    const manageMessages = document.getElementById('manageMessages');

    if (!manageMessages) return;

    if (messages.length === 0) {
        manageMessages.innerHTML = '<p style="text-align:center; color: #999;">Hələ mesaj yoxdur.</p>';
        return;
    }

    manageMessages.innerHTML = messages.map(message => `
        <div class="message-card">
            <p class="message-text">${message.text}</p>
            <div class="message-footer">
                <span>${message.date}</span>
                <button class="delete-btn" onclick="deleteMessage(${message.id}); loadAdminMessages()">Sil</button>
            </div>
        </div>
    `).join('');
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== MOBİL MENU =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// ===== SƏHIFƏ YÜKLƏNDIKDƏ =====
document.addEventListener('DOMContentLoaded', function() {
    checkCurrentUser();
    loadPosts();
    loadResources();
    loadMessages();
    
    // Admin paneldə
    if (window.location.pathname.includes('admin.html')) {
        loadAdminMessages();
    }
});