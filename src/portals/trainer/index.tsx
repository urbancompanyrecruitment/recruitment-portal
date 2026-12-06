import { Navigate, Route, Routes } from 'react-router-dom';
import { UserRole } from '@/domain/interface';
import { RequireRole, SignedOutOnly } from '@/shared/auth/session';
import { ForgotPasswordPage } from '@/shared/passwordReset/ForgotPasswordPage';
import { ResetPasswordPage } from '@/shared/passwordReset/ResetPasswordPage';
import { TrainerLayout } from './components/TrainerLayout';
import { TRAINER_HOME_PATH, TRAINER_ROUTE } from './constant';
import { CandidateProfilePage } from './pages/CandidateProfilePage';
import { CandidatesPage } from './pages/CandidatesPage';
import { LoginPage } from './pages/LoginPage';
import { SchedulePage } from './pages/SchedulePage';

const TrainerPortal = () => (
  <Routes>
    <Route
      path={TRAINER_ROUTE.login}
      element={
        <SignedOutOnly role={UserRole.Trainer} to={TRAINER_HOME_PATH}>
          <LoginPage />
        </SignedOutOnly>
      }
    />
    <Route
      path={TRAINER_ROUTE.forgotPassword}
      element={
        <SignedOutOnly role={UserRole.Trainer} to={TRAINER_HOME_PATH}>
          <ForgotPasswordPage role={UserRole.Trainer} />
        </SignedOutOnly>
      }
    />
    <Route path={TRAINER_ROUTE.resetPassword} element={<ResetPasswordPage role={UserRole.Trainer} />} />
    <Route
      element={
        <RequireRole role={UserRole.Trainer}>
          <TrainerLayout />
        </RequireRole>
      }
    >
      <Route path={TRAINER_ROUTE.schedule} element={<SchedulePage />} />
      <Route path={TRAINER_ROUTE.candidates} element={<CandidatesPage />} />
      <Route path={TRAINER_ROUTE.candidate} element={<CandidateProfilePage />} />
      <Route path="*" element={<Navigate to={TRAINER_HOME_PATH} replace />} />
    </Route>
  </Routes>
);

export default TrainerPortal;
