import { ConfigProvider, Layout } from "antd";
import Authorization from "./features/authorization/Authorization";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

function App() {
  const { Content } = Layout;
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <ConfigProvider
        theme={{
          token: {},

          components: {
            Form: {
              itemMarginBottom: 0,
            },
            Typography: {
              titleMarginBottom: "0",
            },
          },
        }}
      >
        <Layout>
          <Content>
            <Authorization />
          </Content>
        </Layout>
      </ConfigProvider>
    </QueryClientProvider>
  );
}

export default App;
