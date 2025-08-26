// Navigation utility functions

export const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

export const openWhatsApp = (message: string = "Hi CYC Marketing! I'm interested in your services.") => {
  const phoneNumber = '15559876543';
  const encodedMessage = encodeURIComponent(message);
  window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
};