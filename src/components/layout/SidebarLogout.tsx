import { SignOut } from '@phosphor-icons/react';
import { useAuth } from '@/context/AuthContext';

export function SidebarLogout({ expanded }: { expanded: boolean }) {
  const { logout } = useAuth();

  return (
    <div className="w-full p-2 border-t border-base-200">
      <button
        type="button"
        onClick={logout}
        className="btn btn-ghost w-full justify-start gap-4 px-4 h-12 font-normal"
      >
        <SignOut size={22} />
        {expanded && <span>Sair</span>}
      </button>
    </div>
  );
}
