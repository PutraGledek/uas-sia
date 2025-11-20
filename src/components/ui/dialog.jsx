
import * as DialogPrimitive from "@radix-ui/react-dialog";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;

export const DialogContent = ({ children }) => (
  <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay className="fixed inset-0 bg-black/40 backdrop-blur-sm" />
    <DialogPrimitive.Content className="fixed left-1/2 top-1/2 w-[90vw] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white p-6 shadow-xl border border-blue-100">
      {children}
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>
);

export const DialogTitle = (props) => (
  <DialogPrimitive.Title
    {...props}
    className="text-lg font-semibold text-blue-700 mb-2"
  />
);

export const DialogDescription = (props) => (
  <DialogPrimitive.Description
    {...props}
    className="text-sm text-gray-600 mb-4"
  />
);

export const DialogClose = DialogPrimitive.Close;
