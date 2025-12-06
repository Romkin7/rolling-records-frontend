<script setup lang="ts">
import { ref } from 'vue'
import ExternalLink from '../ExternalLink/rr-external-link.vue'
import { RouterLink } from 'vue-router'

const year = ref(new Date().getFullYear())

interface PaymentMethod {
  src: string
  alt: string
}
const paymentMethods: PaymentMethod[] = [
  {
    src: '/images/paytrail.png',
    alt: 'Paytrail',
  },
  {
    src: '/images/paypal.png',
    alt: 'PayPal',
  },
  {
    src: '/images/cash.png',
    alt: 'Cash',
  },
]
</script>

<template>
  <v-footer :elevation="2" padless class="footer">
    <v-container>
      <v-row>
        <v-col class="text-center">
          <h3>Pienet Levykaupat Oy</h3>
          <h4>Markkinointinimi: Rolling Records</h4>
          <p>Y-tunnus: 3575369-4</p>
          <h4>Verkkokauppa</h4>
          <p>Rolling Records <RouterLink to="/customer-service">Asiakaspalvelu</RouterLink></p>
          <p>
            Käyttämällä sivustoamme, hyväksytte meidän verkkokaupan
            <RouterLink to="/terms-of-service">käyttöehdot</RouterLink>,
            <RouterLink to="/privacy-policy">tietosuojakäytäntömme</RouterLink> ja käyttämämme
            <RouterLink to="/cookies-policy">evästeet</RouterLink>.
          </p>
        </v-col>
        <v-col class="text-center">
          <h3>Maksutavat</h3>
          <v-container>
            <v-row justify="center" align="center" dense>
              <v-col
                cols="4"
                class="text-center"
                v-for="method in paymentMethods"
                :key="method.alt"
              >
                <v-img :src="method.src" :alt="method.alt" contain max-height="40" />
              </v-col>
            </v-row>
            <v-row justify="center" align="center" dense>
              <v-col cols="12" class="text-center">
                <p>
                  Käytämme verkkokaupan maksupalveluna
                  <ExternalLink href="https://www.paytrail.com/kuluttaja/tietoa-maksamisesta"
                    >Paytrailia</ExternalLink
                  >,
                  <ExternalLink href="https://www.paypal.com/">PayPalia</ExternalLink>
                  ja <strong>käteismaksua myymälässämme</strong> turvallisten maksujen takaamiseksi.
                </p>
              </v-col>
            </v-row>
          </v-container>
        </v-col>
        <v-col class="text-center">
          <h3>Yhteystiedot</h3>
          <p>
            Sähköposti:
            <ExternalLink href="mailto:rollingrecords.fin@gmail.com"
              >rollingrecords.fin@gmail.com</ExternalLink
            >
          </p>
          <h4>Myymälä</h4>
          <p>Osoite: Vaasanpolku 6, Liikehuoneisto 6, 00500 Helsinki</p>
          <p>Puhelin: <ExternalLink href="tel:+358503445539">+358 50 344 55 39</ExternalLink></p>
          <h4>Aukioloajat</h4>
          <p>Su-Ma: Suljettu</p>
          <p>Ti-Pe: 11-18</p>
          <p>La: 11-16</p>
        </v-col>
      </v-row>
      <v-row>
        <v-col class="text-center">
          <p>
            &copy; {{ year }} Pienet Levykaupat Oy / Rolling Records. Kaikki oikeudet pidätetään.
          </p>
        </v-col>
      </v-row>
      <v-row>
        <v-col class="text-center">
          <p>
            Made with ❤ by
            <ExternalLink href="https://devdesign.fi">DevDesign</ExternalLink>
          </p>
        </v-col>
      </v-row>
    </v-container>
  </v-footer>
</template>

<style scoped>
.footer {
  background-color: var(--rr-color-brand-tertiary);
}

.footer h3,
.footer h4,
.footer p {
  color: var(--rr-color-text-dark);
}

.footer h3 {
  margin-bottom: var(--rr-size-dimension-spacing-5);
}

.footer h4 {
  margin-bottom: var(--rr-size-dimension-spacing-3);
}

.footer p {
  margin-bottom: var(--rr-size-dimension-spacing-2);
}
</style>
