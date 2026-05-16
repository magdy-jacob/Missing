import Swal from 'sweetalert2';

export const showAlert = (title: string, text: string, icon: 'success' | 'error' | 'warning' | 'info' = 'success', language: 'ar' | 'en' = 'ar') => {
  return Swal.fire({
    title,
    text,
    icon,
    confirmButtonText: language === 'ar' ? 'تم' : 'OK',
    confirmButtonColor: '#4A235A', // Matching our purple theme
    customClass: {
      popup: 'rounded-3xl',
      confirmButton: 'rounded-xl px-8 py-2 font-bold'
    }
  });
};

export const showToast = (title: string, icon: 'success' | 'error' | 'warning' | 'info' = 'success', language: 'ar' | 'en' = 'ar') => {
  const Toast = Swal.mixin({
    toast: true,
    position: language === 'ar' ? 'top-end' : 'top-end',
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    didOpen: (toast) => {
      toast.addEventListener('mouseenter', Swal.stopTimer);
      toast.addEventListener('mouseleave', Swal.resumeTimer);
    }
  });

  return Toast.fire({
    icon,
    title
  });
};
