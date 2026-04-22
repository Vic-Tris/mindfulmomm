// Cart calculation and quantity management
function updateCartTotal() {
  // Find all cart items by looking for quantity span patterns
  const allSpans = document.querySelectorAll('span');
  let total = 0;
  let itemCount = 0;
  const quantityMap = new Map();

  allSpans.forEach(span => {
    // Look for quantity numbers (single digits typically)
    const text = span.textContent.trim();
    if (span.style.fontWeight === '800' && !isNaN(text) && text.length <= 2) {
      // This is likely a quantity span
      const quantity = parseInt(text) || 1;
      
      // Find the next price span after this quantity span
      let nextSibling = span.nextElementSibling;
      while (nextSibling) {
        const priceText = nextSibling.textContent.trim();
        if (priceText.includes('₦')) {
          const price = parseInt(priceText.replace(/[₦,]/g, '')) || 0;
          total += price * quantity;
          itemCount += quantity;
          break;
        }
        nextSibling = nextSibling.nextElementSibling;
      }
    }
  });

  // Update total in cart summary
  const allBoldSpans = document.querySelectorAll('span[style*="font-size:24px"]');
  allBoldSpans.forEach(span => {
    if (span.textContent.includes('₦') && span.parentElement.previousElementSibling?.textContent === 'Total') {
      span.textContent = '₦' + total.toLocaleString();
    }
  });

  // Update cart badge count in header
  const headerElements = document.querySelectorAll('generic');
  const checkElements = document.querySelectorAll('[style*="cursor:pointer"]');
  checkElements.forEach(el => {
    if (el.textContent.includes('Cart') && el.textContent.includes('🛒')) {
      const badge = el.querySelector('[style*="generic"]');
      if (badge) {
        badge.textContent = itemCount.toString();
      }
    }
  });
}

// Setup cart quantity buttons
function setupCartQuantity() {
  const allDivs = document.querySelectorAll('div[style*="width:28px"][style*="height:28px"][style*="border-radius:999px"]');
  
  allDivs.forEach(btn => {
    const btnText = btn.textContent.trim();
    if (btnText === '+' || btnText === '−') {
      btn.style.cursor = 'pointer';
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        btn.style.transform = 'scale(0.97)';
        
        // Find the quantity span (previous sibling or nearby)
        let quantitySpan = null;
        let sibling = btn.previousElementSibling;
        while (sibling && !quantitySpan) {
          if (sibling.style.fontWeight === '800' && !isNaN(sibling.textContent.trim())) {
            quantitySpan = sibling;
          }
          sibling = sibling.previousElementSibling;
        }
        
        if (quantitySpan) {
          let qty = parseInt(quantitySpan.textContent) || 1;
          if (btnText === '+') {
            qty++;
          } else if (btnText === '−' && qty > 1) {
            qty--;
          }
          quantitySpan.textContent = qty.toString();
          updateCartTotal();
        }
        
        setTimeout(() => {
          btn.style.transform = 'scale(1)';
        }, 150);
      });
    }
  });
}

// Setup general button clicks
function setupGeneralButtons() {
  const buttons = document.querySelectorAll('button');
  buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const btnText = btn.textContent.trim();
      // Skip quantity buttons (they're divs not buttons)
      if (btnText !== '+' && btnText !== '−') {
        btn.style.transform = 'scale(0.97)';
        alert('Button clicked: ' + btnText);
        setTimeout(() => {
          btn.style.transform = 'scale(1)';
        }, 150);
      }
    });
  });
}

// Initialize
function initCart() {
  setupCartQuantity();
  setupGeneralButtons();
  updateCartTotal();
}

document.addEventListener('DOMContentLoaded', initCart);
initCart();