import { toast, Toaster } from 'sonner';

export const useSuccess = () => {
  return (message: string, description?: string) => {
    toast.success(message, {
      description,
      duration: 4000,
      position: 'top-right',
    });
  };
};

export const useError = () => {
  return (message: string, description?: string) => {
    toast.error(message, {
      description,
      duration: 6000,
      position: 'top-right',
    });
  };
};

export const useInfo = () => {
  return (message: string, description?: string) => {
    toast.info(message, {
      description,
      duration: 4000,
      position: 'top-right',
    });
  };
};

export const useWarning = () => {
  return (message: string, description?: string) => {
    toast.warning(message, {
      description,
      duration: 5000,
      position: 'top-right',
    });
  };
};

export const useLoading = () => {
  return (message: string, promise: Promise<any>) => {
    return toast.promise(promise, {
      loading: message,
      success: 'Operation completed successfully!',
      error: 'Something went wrong. Please try again.',
      position: 'top-right',
    });
  };
};

// Custom hook that combines all toast types
// export const useToastNotifications = () => {
//   const success = useSuccess();
//   const error = useError();
//   const info = useInfo();
//   const warning = useWarning();
//   const loading = useLoading();

//   return {
//     success,
//     error,
//     info,
//     warning,
//     loading,
//   };
// };
