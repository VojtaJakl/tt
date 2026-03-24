document.addEventListener('DOMContentLoaded', () => {

  // ===== SMOOTH SCROLL =====
  function scrollToForm() {
    const formSection = document.getElementById('form');
    if(formSection){
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  const ctaBtn = document.querySelector('.hero-buttons button');
  if(ctaBtn){
    ctaBtn.addEventListener('click', scrollToForm);
  }

  // ===== FORMSPREE =====
  const form = document.querySelector('form');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      fetch(this.action, {
        method: this.method,
        body: new FormData(this),
        headers: {'Accept':'application/json'}
      }).then(response=>{
        if(response.ok){
          alert('Díky za zájem! Brzy tě budeme kontaktovat.');
          this.reset();
        }else{
          alert('Oops, něco se pokazilo.');
        }
      }).catch(()=>alert('Chyba připojení.'));
    });
  }

  // ===== SCROLL REVEAL (NOVÝ) =====
  const revealElements = document.querySelectorAll('.reveal');

  if(revealElements.length > 0){
    const revealObserver = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('show');
        }
      });
    }, { threshold: 0.15 });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  // ===== PARALLAX ORBS (JEMNEJ WOW EFEKT) =====
  const orbs = document.querySelectorAll('.orb');

  if(orbs.length > 0){
    document.addEventListener('mousemove', (e)=>{
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;

      orbs.forEach(el=>{
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
    });
  }

});