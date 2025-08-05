export function getColorForCategory(category) {
  switch (category) {
    case 'technology':
      return 'text-bg-primary';
    case 'culture':
      return 'text-bg-warning';
    default:
      return 'text-bg-primary';
  }
}
