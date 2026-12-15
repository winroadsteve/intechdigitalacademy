declare module '@paystack/inline-js' {
  export interface PaystackTransactionLoadInfo {
    id?: string | number;
    customer?: Record<string, unknown>;
    accessCode?: string;
  }

  export interface PaystackTransactionSuccess {
    id?: string | number;
    reference: string;
    message?: string;
    status?: string;
    trans?: string;
  }

  export interface PaystackResumeCallbacks {
    onLoad?: (info: PaystackTransactionLoadInfo) => void;
    onSuccess?: (tx: PaystackTransactionSuccess) => void;
    onCancel?: () => void;
    onError?: (err: { message?: string }) => void;
  }

  export default class PaystackPop {
    resumeTransaction(accessCode: string, callbacks?: PaystackResumeCallbacks): unknown;
    cancelTransaction(idOrTx: unknown): void;
  }
}
