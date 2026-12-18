import type { RouteType } from 'src/core/types'
import ViewService from 'src/modules/services/views/ViewService.tsx'

export default [
  {
    path: 'services/:slug',
    element: ViewService
  }
] satisfies Array<RouteType>
