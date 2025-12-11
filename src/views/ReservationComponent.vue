<template>
    <div class="min-h-screen bg-gray-100 p-6">

        <!-- BOUTON FLOTTANT -->
        <button @click="downloadPDF"
            class="fixed bottom-6 right-6 bg-[#950C16] hover:bg-red-700 text-white px-5 py-3 rounded-full shadow-xl text-sm font-semibold z-50 ">
            📄 Télécharger PDF
        </button>

        <!-- CONTENU À EXPORTER -->
        <div id="reservationTable" class="bg-white rounded-lg shadow-lg p-6 max-w-6xl mx-auto border">

            <h1 class="text-2xl font-bold text-gray-800 mb-4">Liste des Réservations</h1>

            <table class="w-full border-collapse">
                <thead>
                    <tr class="bg-[#950C16] text-white">
                        <th class="border px-4 py-2 text-left text-sm font-medium">Nom & Table</th>
                        <th class="border px-4 py-2 text-left text-sm font-medium">Type</th>
                        <th class="border px-4 py-2 text-left text-sm font-medium">Date</th>
                        <th class="border px-4 py-2 text-left text-sm font-medium">Customers & Boissons</th>
                        <th class="border px-4 py-2 text-left text-sm font-medium no-pdf">{{ $t('actions') }}</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="reservation in reservations" :key="reservation.id" class="hover:bg-gray-100 transition">

                        <!-- NOM + TABLE -->
                        <td class="border px-4 py-3 text-sm">
                            <div class="font-semibold text-[#950C16]">{{ reservation.user.name }} {{
                                reservation.user.prenom }}</div>
                            <div class="text-gray-500 text-xs">Table : {{ reservation.table.titre }}</div>
                        </td>

                        <!-- TYPE -->
                        <td class="border px-4 py-3 text-sm text-black">{{ reservation.ticket.type }}</td>

                        <!-- DATE -->
                        <td class="border px-4 py-3 text-sm text-black">{{
                            $moment(reservation.created_at).format('DD/MM/YYYY HH:mm') }}</td>

                        <!-- CUSTOMERS & BOISSONS -->
                        <td class="border px-4 py-3 text-xs space-y-2">
                            <div v-for="customer in reservation.customers" :key="customer.id"
                                class="p-2 rounded bg-gray-100 border border-gray-300">
                                <div class="font-semibold text-gray-800">👤 {{ customer.nom }}</div>
                                <div class="text-gray-700 mt-1">
                                    <span class="font-medium">Boissons :</span>
                                    <ul class="ml-3 list-disc">
                                        <li v-if="JSON.parse(customer.boissons).length === 0">Pas de boisson</li>
                                        <li v-for="boisson in JSON.parse(customer.boissons)" :key="boisson.id">
                                            {{ JSON.parse(boisson.nom).fr + (boisson.quantity > 1 ? ' x' +
                                            boisson.quantity : '') }}
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </td>

                        <!-- ACTIONS -->
                        <td class="border px-4 py-3 text-sm no-pdf">
                            <button @click="voirDetails(reservation)"
                                class="px-3 py-1 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded transition">
                                Voir
                            </button>
                            <button @click="ResendTicket(reservation.id)"
                                class="ml-2 px-3 py-1 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded transition">
                                Renvoyer
                            </button>
                        </td>
                    </tr>

                    <tr v-if="reservations.length === 0">
                        <td colspan="5" class="px-4 py-4 text-center text-gray-500">{{ $t('aucunereservationtrouve') }}
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<script>
import html2pdf from "html2pdf.js/dist/html2pdf.bundle.js";

export default {
    data() {
        return {
            reservations: [],
            type: 0
        };
    },

    created() {
        this.type = localStorage.getItem('type');
        if (!localStorage.getItem('jwtToken')) return this.$router.push("/");

        this.axios.get(`${this.$store.state.api}/getReservations`, {
            headers: { Authorization: `Bearer ${localStorage.getItem('jwtToken')}` }
        })
            .then(({ data }) => this.reservations = data)
            .catch(e => e.response?.status === 401 && (localStorage.clear(), this.$router.push("/")));
    },

    methods: {
        voirDetails(reservation) { this.selectedReservation = reservation; },

        ResendTicket(ReservationId) {
            this.axios.get(`${this.$store.state.api}/resend-ticket/${ReservationId}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem("jwtToken")}` }
            }).then(() => this.showToastMessage("Ticket renvoyé", "bg-green-600"))
                .catch(() => this.showToastMessage("Erreur lors de l'envoi", "bg-red-600"));
        },

        downloadPDF() {
            const element = document.getElementById("reservationTable");

            // Cacher toutes les colonnes/action buttons
            const actions = element.querySelectorAll(".no-pdf");
            actions.forEach(el => el.style.display = "none");

            const options = {
                margin: 0.5,
                filename: `reservations_${this.$moment().format("DD_MM_YYYY_HH_mm")}.pdf`,
                image: { type: "jpeg", quality: 0.98 },
                html2canvas: { scale: 2, useCORS: true },
                jsPDF: { unit: "cm", format: "a4", orientation: "landscape" }
            };

            html2pdf().set(options).from(element).save().finally(() => {
                // Rétablir l'affichage après la génération
                actions.forEach(el => el.style.display = "");
            });
        }

    }
};
</script>

<style scoped>
.no-print {
    display: table-cell;
    /* normal à l'écran */
}

@media print {
    .no-print {
        display: none !important;
        /* caché à l'impression / pdf */
    }
}


button {
    transition: all 0.3s ease-in-out;
}

.modal-enter-active,
.modal-leave-active {
    transition: opacity 0.3s ease;
}

.modal-enter,
.modal-leave-to {
    opacity: 0;
}
</style>
