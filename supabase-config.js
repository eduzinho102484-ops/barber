const MATEUS_CONFIG = {
  supabaseUrl: "https://ejhjeiffpocmjewdwfvs.supabase.co",
  supabaseAnonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVqaGplaWZmcG9jbWpld2R3ZnZzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk1MTk3ODEsImV4cCI6MjA5NTA5NTc4MX0.Yn5ge5-otCqYXRpwCd1Z0oGPw2zUY0_W6SIsIufIcxQ",
  appointmentsTable: "appointments",
  slotsTable: "available_slots",
  whatsappNumber: "5511966313290",
  defaultSlots: ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"],
  services: [
    { id: "corte", name: "Corte masculino", duration: "45 min", price: 30 },
    { id: "barba", name: "Barba desenhada", duration: "30 min", price: 20 },
    { id: "combo", name: "Corte + barba", duration: "1h 15 min", price: 45 },
    { id: "sobrancelha", name: "Sobrancelha", duration: "15 min", price: 5 }
  ]
};
