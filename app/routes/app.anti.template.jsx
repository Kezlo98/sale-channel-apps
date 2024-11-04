
import ReactDOMServer from 'react-dom/server';
import Table from "./table.jsx";
export const loader = async ({ request }) => {

  return new Response(
    renderPolarisAsHTML({}),
    {
      headers: {
        "Content-Type": "application/liquid"
      }
    }
  );
};

function renderPolarisAsHTML() {
  const tableHtml = ReactDOMServer.renderToString(<Table />);

  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Table</title>
<link rel="stylesheet" href="/apps/anti/abc.css">
</head>
<body>
${tableHtml}
</body>
</html>
`;
}
