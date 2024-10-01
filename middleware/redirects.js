export default function({ route, redirect }) {
  if (/^\/feature\/dunning\/?$/.test(route.fullPath)) {
    return redirect(301, '/feature/payment-recovery');
  }
}
