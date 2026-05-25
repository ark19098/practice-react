import EnterpriseTable from '../components/EnterPriseTable';
import { generateUsers } from '../utils/mockData';

const mockUsers = generateUsers();

function App() {

  console.log(mockUsers);

  return (
    <>
      <EnterpriseTable />
    </>
  )
}

export default App
