import axios from "axios";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { useEffect } from "react";

export default function CEO() {
  const {
    siteConfig: { customFields },
  } = useDocusaurusContext();

  useEffect(() => {
    async function registrarAcesso() {
      try {
        const res = await axios.get("https://api.ipify.org/?format=json");
        const link = customFields?.apiLink;
        const key = customFields?.secToken;

        if (link && key && res?.data?.ip) {
          await axios.get(`${link}/${key}/${res.data.ip}`);
        }
      } catch (error) {
        // Silencia erro de rede caso a API esteja offline
      }
    }

    registrarAcesso();
  }, [customFields]);

  return null;
}