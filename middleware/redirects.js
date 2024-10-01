export default function({ route, redirect }) {
  if (route.fullPath === '/feature/dunning') {
    return redirect(301, '/feature/payment-recovery');
  }
}
