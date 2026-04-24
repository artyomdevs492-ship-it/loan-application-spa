import { APP_ROUTES } from '../../../shared/constants/routes.ts'

export const applicationSteps = [
  {
    path: APP_ROUTES.personal,
    label: 'Личные данные',
    number: '01',
  },
  {
    path: APP_ROUTES.address,
    label: 'Адрес и работа',
    number: '02',
  },
  {
    path: APP_ROUTES.loan,
    label: 'Параметры займа',
    number: '03',
  },
] as const
