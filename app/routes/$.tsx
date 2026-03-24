import {getIntelligemsConfig} from '@intelligems/headless/hydrogen';
import {LoaderFunctionArgs} from '@shopify/remix-oxygen';


export async function loader({request, context}: LoaderFunctionArgs) {
  const {env} = context;
  const orgId = env.INTELLIGEMS_ORG_ID;
  const intelligems = await getIntelligemsConfig(
  orgId,
    5,
  );
  return {
    intelligems,
  };
}

export default function Component() {
  return null;
}
