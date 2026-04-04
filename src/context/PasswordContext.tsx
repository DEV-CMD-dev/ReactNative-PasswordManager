import { db } from "@/database/db";
import type { Password } from "@/src/interfaces/Password";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";


type PasswordContextType = {
  passwords: Password[];
  addPassword: (password: Omit<Password, "id">) => Promise<void>;
  deletePassword: (id: number) => Promise<void>;
  getPasswords: () => Promise<void>;
};

const PasswordContext = createContext<PasswordContextType | undefined>(undefined);

type ProviderProps = {
  children: ReactNode;
};

export const PasswordProvider = ({ children }: ProviderProps) => {
  const [passwords, setPasswords] = useState<Password[]>([]);

  const getPasswords = async () => {
    const result = await db.getAllAsync<Password>(
      "SELECT * FROM passwords"
    );
    setPasswords(result);
  };

  useEffect(() => {
    getPasswords();
  }, []);

  const addPassword = async (newPassword: Omit<Password, "id">) => {
    await db.runAsync(
      "INSERT INTO passwords (website, user, password) VALUES (?, ?, ?)",
      [newPassword.website, newPassword.user, newPassword.password]
    );

    await getPasswords();
  };

  const deletePassword = async (id: number) => {
    await db.runAsync(
      "DELETE FROM passwords WHERE id = ?",
      [id]
    );

    await getPasswords();
  };

  return (
    <PasswordContext.Provider
      value={{
        passwords,
        addPassword,
        deletePassword,
        getPasswords
      }}
    >
      {children}
    </PasswordContext.Provider>
  );
};

export const usePasswords = () => {
  const context = useContext(PasswordContext);

  if (!context) {
    throw new Error("usePasswords must be used inside PasswordProvider");
  }

  return context;
};