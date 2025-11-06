"use client";

import { useEffect } from "react";
import { errorEmitter } from "@/firebase/error-emitter";
import { useToast } from "@/hooks/use-toast";
import { FirestorePermissionError } from "@/firebase/errors";

export function FirebaseErrorListener() {
  const { toast } = useToast();

  useEffect(() => {
    const handleError = (error: FirestorePermissionError) => {
      console.error(error); 
      
      const isDevelopment = process.env.NODE_ENV === "development";

      toast({
        variant: "destructive",
        title: "Permission Error",
        description: isDevelopment 
          ? `Check browser console for details on Firestore Security Rules denial.`
          : "You don't have permission to perform this action.",
      });

      // In development, we can throw the error to show the Next.js overlay
      if (isDevelopment) {
        // We throw it in a timeout to avoid getting caught by the React boundary
        // that is wrapping the toast invocation.
        setTimeout(() => {
          throw error;
        });
      }
    };

    errorEmitter.on("permission-error", handleError);

    return () => {
      errorEmitter.off("permission-error", handleError);
    };
  }, [toast]);

  return null;
}
