import { UserRole } from '@/domain/interface';
import { ChangePassword } from '@/shared/components/ChangePassword';
import { PortalShell } from '@/shared/components/PortalShell';
import { TRAINER_NAV_ITEMS, TRAINER_WORKSPACE } from '../constant';

export const TrainerLayout = () => (
  <PortalShell
    role={UserRole.Trainer}
    workspace={TRAINER_WORKSPACE}
    navItems={TRAINER_NAV_ITEMS}
    headerExtra={<ChangePassword role={UserRole.Trainer} />}
  />
);
