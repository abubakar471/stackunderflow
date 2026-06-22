import { auth, signOut } from '@/auth';
import { Button } from '@/components/ui/button';
import ROUTES from '@/constants/routes';

export const Home = async () => {
  const session = await auth();

  console.log('session : ', session);

  return (
    <main>
      <div>StackUndeflow homepage</div>

      <form
        action={async () => {
          'use server';
          await signOut({
            redirectTo: ROUTES.SIGN_IN,
          });
        }}
        className="px-10  pt-35"
      >
        <Button type="submit">logout</Button>
      </form>
      <div>username : {session?.user?.name}</div>
    </main>
  );
};

export default Home;
