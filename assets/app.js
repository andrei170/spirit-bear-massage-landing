/* Spirit Bear Massage & Wellness - shared behaviour (modeled on the CFA build) */
(function(){
  var BOOK_URL = "https://www.spiritbearmassage.ca/";
  var SERVICES = [
    {c:"Registered Massage Therapy", p:"Direct billing available"},
    {c:"Injury & Car Accident (MVA) Recovery", p:"Rehab, pain & fascial work"},
    {c:"Reflexology", p:"Pressure-point foot therapy"},
    {c:"Cupping", p:"In the same scent-free room"},
    {c:"Ionic Foot Detox", p:"Add-on wellness service"}
  ];

  function buildBookList(){
    var list=document.getElementById('msList');
    if(!list) return;
    SERVICES.forEach(function(s){
      var a=document.createElement('a');
      a.className='ms'; a.href=BOOK_URL; a.target="_blank"; a.rel="noopener";
      a.innerHTML='<span><span class="c">'+s.c+'</span><br><span class="p">'+s.p+'</span></span><svg class="ic ic-line"><use href="#i-arrow"></use></svg>';
      list.appendChild(a);
    });
  }

  var modal;
  function openModal(){ if(modal) modal.classList.add('open'); }
  function closeModal(){ if(modal) modal.classList.remove('open'); }

  document.addEventListener('DOMContentLoaded', function(){
    modal=document.getElementById('bookModal');
    buildBookList();

    // Booking modal triggers
    document.querySelectorAll('[data-book]').forEach(function(b){
      b.addEventListener('click', function(e){ e.preventDefault(); openModal(); });
    });
    var mx=document.getElementById('modalX'); if(mx) mx.onclick=closeModal;
    if(modal) modal.onclick=function(e){ if(e.target===modal) closeModal(); };

    // Mobile menu
    var mb=document.getElementById('menuBtn'), mm=document.getElementById('mobileMenu');
    if(mb&&mm){
      mb.onclick=function(){ mm.classList.add('open'); };
      var mc=document.getElementById('menuClose'); if(mc) mc.onclick=function(){ mm.classList.remove('open'); };
      var links=mm.querySelectorAll('a'); for(var i=0;i<links.length;i++){ links[i].addEventListener('click',function(){ mm.classList.remove('open'); }); }
    }

    // FAQ
    var qs=document.querySelectorAll('.faq-q');
    for(var f=0;f<qs.length;f++){
      qs[f].addEventListener('click', function(){
        var item=this.parentElement;
        var ans=item.querySelector('.faq-a');
        var isOpen=item.classList.contains('open');
        item.classList.toggle('open');
        ans.style.maxHeight=isOpen?null:ans.scrollHeight+'px';
      });
    }

    // Reveal on scroll
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
    }, {threshold:.12});
    document.querySelectorAll('.rv').forEach(function(el){ io.observe(el); });

    // Demo forms: do not actually submit
    document.querySelectorAll('form[data-demo]').forEach(function(fm){
      fm.addEventListener('submit', function(e){ e.preventDefault(); var n=fm.querySelector('.form-note'); if(n){ n.textContent='Demo form. On the live site this sends to the practice.'; } });
    });
  });
})();
