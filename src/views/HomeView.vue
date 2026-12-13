<template>
  <div class="home">
    <section class="hero">
      <div class="hero-content">
        <span class="welcome">BIENVENUE CHEZ FOOD ORDER</span>

        <h1>
          Vos repas préférés,
          <span>livrés chez vous.</span>
        </h1>

        <p>
          Découvrez une nouvelle façon de commander. Simple, rapide et pratique, profitez de vos
          repas préférés sans quitter votre maison.
        </p>

        <RouterLink to="/menu" class="hero-btn">
          Découvrir le menu
          <span>→</span>
        </RouterLink>

        <div class="hero-info">
          <div>
            <strong>Rapide</strong>
            <small>Livraison efficace</small>
          </div>
          <div>
            <strong>Simple</strong>
            <small>Commande facile</small>
          </div>
          <div>
            <strong>Pratique</strong>
            <small>À votre rythme</small>
          </div>
        </div>
      </div>

      <div class="hero-image">
        <img src="../assets/images/hero.jpg" alt="Service de livraison" />
        <div class="delivery-card">
          <span class="delivery-icon"><i class="bi bi-bicycle"></i></span>
          <div>
            <strong>Livraison à domicile</strong>
            <small>Votre commande, chez vous !</small>
          </div>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section class="about">
      <div class="section-title">
        <span>POURQUOI NOUS CHOISIR ?</span>
        <h2>La livraison devient plus simple</h2>
        <p>
          Food Order vous accompagne pour commander facilement et profiter de vos repas en toute
          tranquillité.
        </p>
      </div>

      <div class="features">
        <div class="feature-card">
          <div class="feature-icon"><i class="bi bi-lightning-charge-fill"></i></div>
          <h3>Rapidité</h3>
          <p>Gagnez du temps grâce à un service de commande simple et rapide.</p>
        </div>

        <div class="feature-card">
          <div class="feature-icon"><i class="bi bi-phone-fill"></i></div>
          <h3>Facilité</h3>
          <p>Parcourez le menu et passez votre commande en quelques clics.</p>
        </div>

        <div class="feature-card">
          <div class="feature-icon"><i class="bi bi-house-fill"></i></div>
          <h3>Confort</h3>
          <p>Profitez de vos repas préférés directement chez vous.</p>
        </div>
      </div>
    </section>

    <!-- How it works -->
    <section class="steps-section">
      <div class="section-title">
        <span>COMMENT ÇA MARCHE ?</span>
        <h2>Commandez en 3 étapes</h2>
      </div>

      <div class="steps">
        <div class="step">
          <div class="step-number">01</div>
          <div class="step-icon"><i class="bi bi-search"></i></div>
          <h3>Choisissez</h3>
          <p>Découvrez notre menu et choisissez vos repas.</p>
        </div>

        <div class="step">
          <div class="step-number">02</div>
          <div class="step-icon"><i class="bi bi-cart-check-fill"></i></div>
          <h3>Commandez</h3>
          <p>Ajoutez vos choix au panier et validez votre commande.</p>
        </div>

        <div class="step">
          <div class="step-number">03</div>
          <div class="step-icon"><i class="bi bi-bicycle"></i></div>
          <h3>Recevez</h3>
          <p>Installez-vous confortablement et profitez de votre repas.</p>
        </div>
      </div>
    </section>

    <!-- Call to action -->
    <section class="cta">
      <div>
        <span>ENVIE DE VOUS FAIRE PLAISIR ?</span>
        <h2>Votre prochain repas commence ici !</h2>
        <p>Quelques clics suffisent pour découvrir notre menu.</p>
      </div>

      <RouterLink to="/menu" class="cta-btn"> Commander maintenant → </RouterLink>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="footer-brand">
        <h2>Food <span>Order.</span></h2>
        <p>Votre satisfaction, notre priorité.</p>
      </div>

      <p class="copyright">© 2026 Food Order. Tous droits réservés.</p>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'HomeView',
  inheritAttrs: false,
}
</script>

<style scoped>
.home {
  color: #252525;
  font-family: Arial, sans-serif;
}

/* HERO */
.hero {
  min-height: 510px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 45px;
  padding: 65px 8%;
  background: #fff8f1;
}

.hero-content {
  flex: 1;
  max-width: 540px;
}

.welcome,
.section-title span,
.cta span {
  color: #e56b35;
  font-size: 13px;
  font-weight: bold;
  letter-spacing: 2px;
}

.hero h1 {
  font-size: 48px;
  line-height: 1.2;
  margin: 22px 0;
  color: #242424;
}

.hero h1 span {
  color: #e56b35;
}

.hero-content > p {
  color: #777;
  line-height: 1.8;
  font-size: 16px;
  margin-bottom: 28px;
}

.hero-btn,
.cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 15px;
  background: #e56b35;
  color: white;
  padding: 15px 25px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: bold;
  transition: 0.3s;
}

.hero-btn:hover,
.cta-btn:hover {
  background: #c95120;
  transform: translateY(-3px);
}

.hero-info {
  display: flex;
  gap: 30px;
  margin-top: 40px;
}

.hero-info div {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.hero-info strong {
  font-size: 15px;
}

.hero-info small {
  color: #888;
  font-size: 12px;
}

.hero-image {
  flex: 1;
  max-width: 480px;
  position: relative;
}

.hero-image img {
  width: 100%;
  height: 390px;
  object-fit: cover;
  border-radius: 20px;
}

.delivery-card {
  position: absolute;
  bottom: 20px;
  left: -30px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 5px 25px #00000015;
}

.delivery-icon {
  font-size: 30px;
}

.delivery-card div {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.delivery-card strong {
  font-size: 13px;
}

.delivery-card small {
  color: #888;
  font-size: 11px;
}

/* ABOUT */
.about {
  padding: 75px 8%;
  text-align: center;
}

.section-title {
  max-width: 600px;
  margin: 0 auto 45px;
}

.section-title h2 {
  font-size: 32px;
  margin: 15px 0;
}

.section-title p {
  color: #888;
  line-height: 1.7;
}

.features {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
}

.feature-card {
  padding: 30px 22px;
  border: 1px solid #eee;
  border-radius: 14px;
  transition: 0.3s;
}

.feature-card:hover {
  transform: translateY(-7px);
  box-shadow: 0 8px 25px #00000010;
}

.feature-icon {
  font-size: 35px;
  margin-bottom: 15px;
}

.feature-card h3 {
  margin-bottom: 12px;
}

.feature-card p {
  color: #888;
  line-height: 1.7;
  font-size: 14px;
}

/* STEPS */
.steps-section {
  padding: 75px 8%;
  background: #fff8f1;
  text-align: center;
}

.steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

.step {
  position: relative;
  padding: 25px;
}

.step-number {
  color: #e56b35;
  font-size: 14px;
  font-weight: bold;
}

.step-icon {
  font-size: 40px;
  margin: 15px 0;
}

.step h3 {
  margin-bottom: 10px;
}

.step p {
  color: #888;
  font-size: 14px;
  line-height: 1.7;
}

/* CTA */
.cta {
  margin: 65px 8%;
  padding: 45px;
  background: #282828;
  color: white;
  border-radius: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 25px;
}

.cta h2 {
  margin: 12px 0;
  font-size: 27px;
}

.cta p {
  color: #ccc;
  font-size: 14px;
}

.cta-btn {
  white-space: nowrap;
}

/* FOOTER */
.footer {
  background: #202020;
  color: white;
  padding: 35px 8%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}

.footer-brand h2 span {
  color: #e56b35;
}

.footer-brand p {
  color: #aaa;
  font-size: 13px;
  margin-top: 8px;
}

.copyright {
  color: #888;
  font-size: 12px;
}

/* Bootstrap */
.feature-icon i,
.step-icon i {
  font-size: 32px;
  color: #e56b35;
}

.delivery-card i {
  font-size: 30px;
  color: #e56b35;
}

/* RESPONSIVE */
@media (max-width: 850px) {
  .hero {
    flex-direction: column;
    padding: 45px 6%;
  }

  .hero-content {
    max-width: 100%;
  }

  .hero-image {
    max-width: 100%;
    width: 100%;
  }

  .features,
  .steps {
    grid-template-columns: 1fr;
  }

  .cta {
    flex-direction: column;
    align-items: flex-start;
    margin: 40px 5%;
  }
}

@media (max-width: 500px) {
  .hero h1 {
    font-size: 35px;
  }

  .hero-info {
    gap: 15px;
  }

  .hero-info small {
    font-size: 10px;
  }

  .hero-image img {
    height: 280px;
  }

  .delivery-card {
    left: 5px;
  }

  .section-title h2 {
    font-size: 25px;
  }

  .footer {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
