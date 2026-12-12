{
  const mensagem = "Olá, Karolina! Gostaria de agendar uma sessão.";
  const linkWhatsapp = `https://wa.me/5537998750559?text=${encodeURIComponent(mensagem)}`;

  for (const link of document.querySelectorAll("a.whatsapp")) {
    link.href = linkWhatsapp;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
}
