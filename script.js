'use strict';

const productsMenu = document.querySelector('.products-menu');

document.addEventListener('click', (event) => {
  if (productsMenu?.open && !productsMenu.contains(event.target)) {
    productsMenu.open = false;
  }
});

productsMenu?.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && productsMenu.open) {
    productsMenu.open = false;
    productsMenu.querySelector('summary').focus();
  }
});

const form = document.querySelector('[data-email-form]');

if (form) {
  const chinese = document.documentElement.lang === 'zh';
  const category = form.elements.namedItem('category');
  const requestedCategory = new URLSearchParams(window.location.search).get('category');
  if (requestedCategory && Array.from(category.options).some((option) => option.value === requestedCategory)) {
    category.value = requestedCategory;
  }

  const labels = {
    name: chinese ? '姓名' : 'Name',
    company: chinese ? '公司名称' : 'Company',
    email: chinese ? '商务邮箱' : 'Business email',
    market: chinese ? '目标市场' : 'Target market',
    category: chinese ? '产品品类' : 'Product category',
    format: chinese ? '意向剂型' : 'Preferred dosage form',
    volume: chinese ? '预计订购量' : 'Estimated order volume',
    message: chinese ? '项目需求' : 'Project details',
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const details = Array.from(new FormData(form), ([field, value]) => {
      if (!value.trim()) return '';
      const control = form.elements.namedItem(field);
      const displayValue = control instanceof HTMLSelectElement
        ? control.selectedOptions[0].textContent
        : value.trim();
      return `${labels[field]}: ${displayValue}`;
    }).filter(Boolean);

    const subject = encodeURIComponent(form.dataset.subject);
    const body = encodeURIComponent(details.join('\r\n'));
    form.querySelector('.form-status').hidden = false;
    window.location.href = `${form.getAttribute('action')}?subject=${subject}&body=${body}`;
  });
}
