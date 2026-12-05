/* ==========================================================================
   DOUCEUR DE SICA — SCRIPT PRINCIPAL
   Gestion : Catalogue, Filtres, Modale, Formulaire, WhatsApp & Animations
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. CONFIGURATION GÉNÉRALE (À personnaliser)
  const WHATSAPP_NUMBER = '2290197000000'; // Sans '+' ni espaces

  // Catalogue des créations (utilisé sur index.html et creations.html)
  const creations = [
    {
      id: 1,
      featured: true,
      title: "L'Éclat Floral de Sica",
      category: 'evenements',
      categoryLabel: "Gâteau d'Événement",
      price: 'Sur devis · À partir de 20 parts',
      shortDesc: "Pièce montée romantique habillée de fleurs fraîches et d'un lissage velouté.",
      fullDesc: "Conçu pour les mariages et grandes cérémonies, ce gâteau allie esthétique florale délicate et équilibre parfait en bouche, sans lourdeur.",
      flavors: 'Génoise moelleuse vanille de Madagascar · Compotée de framboises · Crème diplomate légère',
      image: 'https://images.unsplash.com/photo-1622063531136-e7efff4ece72?auto=format&fit=crop&w=1000&q=85'
    },
    {
      id: 2,
      featured: false,
      title: 'Célébration Dorée',
      category: 'evenements',
      categoryLabel: "Gâteau d'Événement",
      price: 'Sur devis · À partir de 15 parts',
      shortDesc: 'Création festive sur-mesure aux finitions épurées pour anniversaires et galas.',
      fullDesc: 'Une silhouette élégante pensée pour illuminer votre table de réception. Personnalisable selon vos couleurs et votre thème.',
      flavors: 'Biscuit financier noisette · Croustillant praliné feuilletine · Ganache montée vanille-chocolat blanc',
      image: 'https://images.unsplash.com/photo-1639501717749-a67809e4bc0e?auto=format&fit=crop&w=1000&q=85'
    },
    {
      id: 3,
      featured: true,
      title: "L'Intense Cacao Grand Cru",
      category: 'entremets',
      categoryLabel: 'Entremet Signature',
      price: 'À partir de 22 000 FCFA (6-8 parts)',
      shortDesc: 'Mousse aérienne au chocolat noir 70%, cœur fondant caramel et biscuit cacao.',
      fullDesc: 'Un hommage aux amateurs de vrai chocolat : une texture soyeuse relevée par une pointe de fleur de sel et un biscuit moelleux sans farine.',
      flavors: 'Chocolat noir 70% · Caramel beurre salé · Sablé croustillant au cacao torréfié',
      image: 'https://images.unsplash.com/photo-1572897305554-9b38c937edba?auto=format&fit=crop&w=1000&q=85'
    },
    {
      id: 4,
      featured: false,
      title: 'Tarte Jardin de Baies',
      category: 'entremets',
      categoryLabel: 'Tarte Fine',
      price: 'À partir de 18 000 FCFA (6-8 parts)',
      shortDesc: 'Pâte sucrée pur beurre aux amandes, crème infusée à la tonka et fruits frais.',
      fullDesc: "Croquante et rafraîchissante, cette tarte met à l'honneur la fraîcheur des fruits rouges sur une crème onctueuse peu sucrée.",
      flavors: 'Pâte sucrée amande · Crème légère fève tonka · Fraises, myrtilles et mûres fraîches',
      image: 'https://images.unsplash.com/photo-1778448699282-ec9834cb5812?auto=format&fit=crop&w=1000&q=85'
    },
    {
      id: 5,
      featured: true,
      title: 'Écrin Macarons de Sica',
      category: 'coffrets',
      categoryLabel: 'Coffret & Cadeau',
      price: '15 000 FCFA (Coffret 12 pièces)',
      shortDesc: 'Assortiment raffiné de macarons coques croquantes et ganaches parfumées.',
      fullDesc: 'Idéal pour offrir ou accompagner un café gourmand lors de vos réceptions privées et réunions professionnelles.',
      flavors: 'Pistache torréfiée · Passion chocolat · Framboise litchi · Vanille bourbon',
      image: 'https://images.unsplash.com/photo-1775513173725-519cecfb646e?auto=format&fit=crop&w=1000&q=85'
    },
    {
      id: 6,
      featured: false,
      title: "L'Aube Feuilletée",
      category: 'coffrets',
      categoryLabel: 'Coffret Brunch',
      price: 'À partir de 16 000 FCFA (10 pièces)',
      shortDesc: 'Viennoiseries artisanales pur beurre dorées au four chaque matin.',
      fullDesc: "Un feuilletage aérien et croustillant pensé pour vos petits-déjeuners d'entreprise, brunchs du week-end et accueils VIP.",
      flavors: 'Beurre de baratte AOP · Croissants classiques · Pains au chocolat & feuilletés aux amandes',
      image: 'https://images.unsplash.com/photo-1548538931-b47653628cdc?auto=format&fit=crop&w=1000&q=85'
    }
  ];

  // Initialisation des icônes et de l'année courante
  const refreshIcons = () => {
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  };
  refreshIcons();

  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. HEADER AU SCROLL & MENU MOBILE
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });

    document.querySelectorAll('.mobile-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
      });
    });
  }

  // 3. RENDU DES CARTES (Accueil & Portfolio)
  const createCardMarkup = (item) => `
    <article class="creation-card" data-id="${item.id}" tabindex="0" role="button" aria-label="Voir les détails de ${item.title}">
      <div class="creation-media">
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
        <span class="creation-badge">${item.categoryLabel}</span>
      </div>
      <div class="creation-body">
        <div>
          <h3 class="creation-title">${item.title}</h3>
          <p class="creation-desc">${item.shortDesc}</p>
        </div>
        <div class="creation-footer">
          <span class="creation-price">${item.price}</span>
          <span class="creation-more">
            Détails <i data-lucide="arrow-right"></i>
          </span>
        </div>
      </div>
    </article>
  `;

  const featuredGrid = document.getElementById('featured-grid');
  if (featuredGrid) {
    const featuredItems = creations.filter((item) => item.featured).slice(0, 3);
    featuredGrid.innerHTML = featuredItems.map(createCardMarkup).join('');
    refreshIcons();
  }

  const portfolioGrid = document.getElementById('portfolio-grid');
  const renderPortfolio = (filter = 'all') => {
    if (!portfolioGrid) return;
    const filtered = filter === 'all' ? creations : creations.filter((item) => item.category === filter);
    portfolioGrid.innerHTML = filtered.map(createCardMarkup).join('');
    refreshIcons();
  };

  if (portfolioGrid) {
    renderPortfolio('all');

    const filterButtons = document.querySelectorAll('#filter-buttons .filter-btn');
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderPortfolio(btn.dataset.filter);
      });
    });
  }

  // 4. MODALE DE DÉTAIL D'UNE CRÉATION
  const modal = document.getElementById('creation-modal');
  const closeModalBtn = document.getElementById('close-modal');
  const modalOrderBtn = document.getElementById('modal-order-btn');
  let activeCreationTitle = '';

  const openModal = (id) => {
    if (!modal) return;
    const item = creations.find((c) => c.id === Number(id));
    if (!item) return;

    activeCreationTitle = item.title;
    document.getElementById('modal-img').src = item.image;
    document.getElementById('modal-img').alt = item.title;
    document.getElementById('modal-category').textContent = item.categoryLabel;
    document.getElementById('modal-title').textContent = item.title;
    document.getElementById('modal-price').textContent = item.price;
    document.getElementById('modal-desc').textContent = item.fullDesc;
    document.getElementById('modal-flavors').textContent = item.flavors;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  // Délégation de clic (souris & clavier) sur les grilles
  [featuredGrid, portfolioGrid].forEach((grid) => {
    if (!grid) return;
    grid.addEventListener('click', (e) => {
      const card = e.target.closest('.creation-card');
      if (card) openModal(card.dataset.id);
    });
    grid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.creation-card');
        if (card) {
          e.preventDefault();
          openModal(card.dataset.id);
        }
      }
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeModal();
    }
  });

  // Redirection vers commander.html avec le nom de la création pré-rempli
  if (modalOrderBtn) {
    modalOrderBtn.addEventListener('click', () => {
      window.location.href = `commander.html?creation=${encodeURIComponent(activeCreationTitle)}`;
    });
  }

  // 5. PAGE COMMANDER : PRÉ-REMPLISSAGE, FORMULAIRE & WHATSAPP
  const orderForm = document.getElementById('order-form');
  const selectedCreationInput = document.getElementById('selected-creation');
  const eventDateInput = document.getElementById('event-date');

  // Empêcher la sélection d'une date passée
  if (eventDateInput) {
    eventDateInput.min = new Date().toISOString().split('T')[0];
  }

  // Récupérer le paramètre ?creation=... envoyé depuis la modale
  if (selectedCreationInput) {
    const params = new URLSearchParams(window.location.search);
    const creationParam = params.get('creation');
    if (creationParam) {
      selectedCreationInput.value = creationParam;
    }
  }

  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  const showToast = (msg) => {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4500);
  };

  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const clientName = document.getElementById('client-name').value.trim();
      showToast(`Merci ${clientName} ! Votre demande de devis est enregistrée. Nous vous répondons sous 24h.`);
      orderForm.reset();
    });
  }

  const whatsappBtn = document.getElementById('whatsapp-btn');
  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
      const name = document.getElementById('client-name').value.trim() || 'Client';
      const occasion = document.getElementById('event-type').value;
      const date = document.getElementById('event-date').value || 'À définir';
      const parts = document.getElementById('guests-count').value || 'À définir';
      const creation = document.getElementById('selected-creation').value.trim() || 'Sur-mesure';
      const details = document.getElementById('client-message').value.trim() || 'Aucun détail supplémentaire';

      const message =
        `Bonjour Douceur de Sica !%0A` +
        `Je souhaite un devis :%0A` +
        `• Nom : ${encodeURIComponent(name)}%0A` +
        `• Occasion : ${encodeURIComponent(occasion)}%0A` +
        `• Date : ${encodeURIComponent(date)}%0A` +
        `• Nombre de parts : ${encodeURIComponent(parts)}%0A` +
        `• Création / Parfum : ${encodeURIComponent(creation)}%0A` +
        `• Détails : ${encodeURIComponent(details)}`;

      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank', 'noopener');
    });
  }

  // 6. ANIMATION D'APPARITION AU DÉFILEMENT
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('visible'));
  }
});