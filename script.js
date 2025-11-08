// تحديث ملف JavaScript الرئيسي لربط الشارات الصوتية بالأيقونات

document.addEventListener('DOMContentLoaded', function() {
    // تحديد العناصر
    const seriesItems = document.querySelectorAll('.series-item');
    const themePlayer = document.getElementById('theme-player');
    const closeBtn = document.querySelector('.close-btn');
    const activeSeriesImg = document.querySelector('.active-series-img');
    const activeSeriesName = document.querySelector('.active-series-name');
    const themeAudio = document.getElementById('theme-audio');
    
    // مصفوفة تحتوي على بيانات المسلسلات
    const seriesData = {
        digimon: {
            name: "أبطال الديجيتال",
            image: "images/digimon_adventure.jpeg",
            theme: "audio/digimon_theme.mp3"
        },
        captain_majid: {
            name: "كابتن ماجد",
            image: "images/captain_majid.jpeg",
            theme: "audio/captain_majid_theme.mp3"
        },
        ahdalasdqa: {
            name: " عهد الاصدقاء",
            image: "images/ahdalasdqa.jpg",
            theme: "audio/ahdalasdqa.mp3"
        },
        hunter_x_hunter: {
            name: "القناص",
            image: "images/hunter_x_hunter.jpeg",
            theme: "audio/hunter_x_hunter_theme.mp3"
        },
        dragon_ball: {
            name: "دراغون بول",
            image: "images/dragon_ball.png",
            theme: "audio/dragon_ball_theme.mp3"
        },
        pokemon: {
            name: "بوكيمون",
            image: "images/pokemon.jpg",
            theme: "audio/pokemon_theme.mp3"
        },
        sally: {
            name: "سالي",
            image: "images/sally.jpeg",
            theme: "audio/sally_theme.mp3"
        },
        detective_conan: {
            name: "المحقق كونان",
            image: "images/detective_conan.jpeg",
            theme: "audio/detective_conan_theme.mp3"
        },
        inazuma_eleven: {
            name: "أبطال الكرة",
            image: "images/inazuma_eleven.jpeg",
            theme: "audio/inazuma_eleven_theme.mp3"
        },
        captain_tsubasa: {
            name: "الشبح",
            image: "images/captain_tsubasa.jpeg",
            theme: "audio/captain_tsubasa_theme.mp3"
        },
        Dice: {
            name: "دايس",
            image: "images/Dice.jpg",
            theme: "audio/Dice.mp3"
        },
         Dreland: {
            name: "دريلاند",
            image: "images/Dreland.jpg",
            theme: "audio/Dreland.mp3"
         },
          ydatenjam: {
            name: "يدايتين جامب",
            image: "images/ydatenjam.jpg",
            theme: "audio/ydatenjam.mp3"
          },
            estmaster: {
            name: " صقور الارض ",
            image: "images/estmaster.jpg",
            theme: "audio/estmaster.mp3"
            },
            yonboa: {
            name: "ينبوع الاحلام",
            image: "images/yonboa.jpg",
            theme: "audio/yonboa.mp3"
        },
          acadymaalshorta: {
            name: " أكادمية الشرطة",
            image: "images/acadymaalshorta.jpeg",
            theme: "audio/acadymaalshorta.mp3"
        },
           ajnhakandam: {
            name: " أجنحة كاندام ",
            image: "images/ajnhakandam.jpeg",
            theme: "audio/ajnhakandam.mp3"
        },      
            alhdeqaalsrya: {
            name: "  الحدية السرية",
            image: "images/alhdeqaalsrya.jpeg",
            theme: "audio/alhdeqaalsrya.mp3"
        },      
             almdaffon: {
            name: " المدافعون ",
            image: "images/almdaffon.jpeg",
            theme: "audio/almdaffon.mp3"
        },      
              almqatlalnbel: {
            name: "  المقاتل النبيل",
            image: "images/almqatlalnbel.jpeg",
            theme: "audio/almqatlalnbel.mp3"
        },      
               alnameralmkna: {
            name: "  النمر المقنع",
            image: "images/alnameralmkna.jpeg",
            theme: "audio/alnameralmkna.mp3"
        },      
                alsrap: {
            name: "  السراب",
            image: "images/alsrap.jpeg",
            theme: "audio/alsrap.mp3"
        },      
                 alsyadaljarey: {
            name: "  الصياد الجريء",
            image: "images/alsyadaljarey.jpeg",
            theme: "audio/alsyadaljarey.mp3"
        },      
                  alsyfalqatea: {
            name: "  السيف القاطع",
            image: "images/alsyfalqatea.jpeg",
            theme: "audio/alsyfalqatea.mp3"
        },
             anawaky: {
            name: "   أنا و أخي",
            image: "images/anawaky.jpeg",
            theme: "audio/anawaky.mp3"
        },
                 asraralmohir: {
            name: "    اسرار المحيط",
            image: "images/asraralmohir.jpeg",
            theme: "audio/asraralmohir.mp3"
        },
                     babar: {
            name: "    بابار ",
            image: "images/babar.jpeg",
            theme: "audio/babar.mp3"
        },
                         babbay: {
            name: "     باباي",
            image: "images/babbay.jpeg",
            theme: "audio/babbay.mp3"
        },
                             batman: {
            name: "  باتمان",
            image: "images/batman.jpeg",
            theme: "audio/batman.mp3"
        },
                                 beblayd: {
            name: "   بيبليد",
            image: "images/beblayd.jpeg",
            theme: "audio/beblayd.mp3"
        },
                                     bedaball: {
            name: "    بيدابول ",
            image: "images/bedaball.jpeg",
            theme: "audio/bedaball.mp3"
        },
                                         blackcat: {
            name: "    blackcat ",
            image: "images/blackcat.jpeg",
            theme: "audio/blackcat.mp3"
        },
                                             blezenteen: {
            name: "   بليزنتيينز ",
            image: "images/blezenteen.jpeg",
            theme: "audio/blezenteen.mp3"
        },
                                                 blowdaymond: {
            name: "    الماسة الزرقاء ",
            image: "images/blowdaymond.jpeg",
            theme: "audio/blowdaymond.mp3"
        },
                                                     dayalshogaa: {
            name: "    داي الشجاع ",
                                                         image: "images/dayalshogaa.jpg",
            theme: "audio/dayalshogaa.mp3"
        }
    };
    
    // إضافة تأثير حركي للأيقونات عند التحميل
    seriesItems.forEach((item, index) => {
        // تأخير ظهور كل أيقونة بشكل متتالي
        setTimeout(() => {
            item.style.opacity = "1";
            item.style.transform = "translateY(0)";
        }, 100 * index);
        
        // إضافة تأثير عند تحريك الماوس فوق الأيقونة
        item.addEventListener('mouseenter', function() {
            this.style.transform = "translateY(-10px) scale(1.05)";
            this.style.boxShadow = "0 15px 30px rgba(0, 0, 0, 0.3)";
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = "translateY(0) scale(1)";
            this.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.2)";
        });
        
        // إضافة تفاعل عند النقر على الأيقونة
        item.addEventListener('click', function() {
            const seriesId = this.getAttribute('data-series');
            const series = seriesData[seriesId];
            
            // تحديث معلومات المشغل
            activeSeriesImg.src = series.image;
            activeSeriesImg.alt = series.name;
            activeSeriesName.textContent = series.name;
            
            // تحديث مسار الشارة
            themeAudio.src = series.theme;
            
            // عرض مشغل الشارة مع تأثير حركي
            themePlayer.style.display = 'flex';
            setTimeout(() => {
                themePlayer.style.opacity = '1';
                // تشغيل الشارة تلقائياً
                themeAudio.play().catch(e => console.log("لم يتم تشغيل الصوت تلقائياً:", e));
            }, 10);
            
            // تحريك الأيقونة إلى المركز
            animateIconToCenter(this);
        });
    });
    
    // إغلاق مشغل الشارة
    closeBtn.addEventListener('click', function() {
        themePlayer.style.opacity = '0';
        setTimeout(() => {
            themePlayer.style.display = 'none';
            // إيقاف تشغيل الشارة عند الإغلاق
            themeAudio.pause();
            themeAudio.currentTime = 0;
        }, 300);
    });
    
    // تحريك الأيقونة إلى المركز
    function animateIconToCenter(element) {
        // الحصول على موقع الأيقونة
        const rect = element.getBoundingClientRect();
        const iconX = rect.left + rect.width / 2;
        const iconY = rect.top + rect.height / 2;
        
        // الحصول على موقع منتصف الشاشة
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        // إنشاء نسخة من الأيقونة للتحريك
        const clone = element.cloneNode(true);
        clone.style.position = 'fixed';
        clone.style.left = iconX - rect.width / 2 + 'px';
        clone.style.top = iconY - rect.height / 2 + 'px';
        clone.style.width = rect.width + 'px';
        clone.style.height = rect.height + 'px';
        clone.style.zIndex = '1000';
        clone.style.transition = 'all 0.5s ease-in-out';
        clone.style.pointerEvents = 'none';
        
        // إضافة النسخة إلى الصفحة
        document.body.appendChild(clone);
        
        // تحريك النسخة إلى المركز
        setTimeout(() => {
            clone.style.left = centerX - rect.width / 2 + 'px';
            clone.style.top = centerY - rect.height / 2 + 'px';
            clone.style.transform = 'scale(1.2)';
        }, 10);
        
        // إزالة النسخة بعد انتهاء التحريك
        setTimeout(() => {
            clone.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(clone);
            }, 500);
        }, 1000);
    }
    
    // إضافة تأثيرات إضافية للخلفية
    const backgroundContainer = document.querySelector('.background-container');
    
    // تغيير حجم وموضع الخلفية عند التمرير
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        const scale = 1 + scrollPosition * 0.0005;
        const rotate = scrollPosition * 0.02;
        
        document.querySelector('.animated-bg').style.transform = `scale(${scale}) rotate(${rotate}deg)`;
    });
    
    // إضافة تأثير تفاعلي للخلفية عند تحريك الماوس
    document.addEventListener('mousemove', function(e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        document.querySelector('.logo').style.transform = `translate(${mouseX * 20 - 10}px, ${mouseY * 20 - 10}px) scale(${1 + mouseY * 0.1})`;
    });
});

// إضافة تأثير تحميل الصفحة
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // إضافة فئة CSS للعناصر لتظهر بشكل تدريجي
    setTimeout(() => {
        document.querySelector('h1').style.opacity = '1';
        document.querySelector('h1').style.transform = 'translateY(0)';
    }, 300);
});
