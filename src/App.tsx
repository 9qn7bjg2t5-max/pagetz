import React from "react";
import { Container, Stack } from "@mui/material";
import { WithdrawalMethodSection } from "./components/WithdrawalMethodSection";
import { AmountsSection } from "./components/AmountsSection";
import { RequisitesSection } from "./components/RequisitesSection";
import { WithdrawalMethod, RequisiteType } from "./model/types";
import { colors } from "./styles/variables";
import "./App.css";

function App() {
  const [method, setMethod] = React.useState<WithdrawalMethod>("banks");
  const [requisiteType, setRequisiteType] = React.useState<RequisiteType>("card");
  const [saveRequisites, setSaveRequisites] = React.useState(true);
  const [cardNumber, setCardNumber] = React.useState("");
  const [ownerName, setOwnerName] = React.useState("");
  const [address, setAddress] = React.useState("");

  const handleMethodChange = (newMethod: WithdrawalMethod) => {
    setMethod(newMethod);
  };

  const handleRequisiteTypeChange = (newType: RequisiteType) => {
    setRequisiteType(newType);
  };

  const handleSaveRequisitesChange = (save: boolean) => {
    setSaveRequisites(save);
  };

  const handleBankClick = () => {
    // База для будущего функционала выбора банка
  };

  const handleGiveDecrease = () => {
    // База для будущего функционала уменьшения суммы
  };

  const handleGiveIncrease = () => {
    // База для будущего функционала увеличения суммы
  };

  const handleReceiveDecrease = () => {
    // База для будущего функционала уменьшения суммы
  };

  const handleReceiveIncrease = () => {
    // База для будущего функционала увеличения суммы
  };

  return (
    <Container maxWidth="sm" sx={{ maxWidth: 460, py: 3 }}>
      <Stack spacing={2.5} component="main">
        <WithdrawalMethodSection
          method={method}
          onMethodChange={handleMethodChange}
          selectedBank={{
            bankName: "Альфа-банк cash-in",
            exchangeRate: "1 USDT = 61.55 RUR",
          }}
          onBankClick={handleBankClick}
        />

        <AmountsSection
          config={{
            fields: [
              {
                id: "give",
                label: "Отдаете (лот 1000)",
                currency: "Ethereum, ETH",
                amount: "1 300.00000",
                onDecrease: handleGiveDecrease,
                onIncrease: handleGiveIncrease,
              },
              {
                id: "receive",
                label: "Получаете (лот 1000)",
                currency: "Рубль, RUR",
                amount: "1 200.00",
                onDecrease: handleReceiveDecrease,
                onIncrease: handleReceiveIncrease,
              },
            ],
            progress: {
              bars: [
                { value: 100, color: colors.progress.barDark1 },
                { value: 100, color: colors.progress.barDark2 },
                { value: 0, color: colors.background.progress },
                { value: 0, color: colors.background.progress },
              ],
              labels: ["min", "50%", "75%", "max"],
            },
          }}
        />

        <RequisitesSection
          requisiteType={requisiteType}
          onRequisiteTypeChange={handleRequisiteTypeChange}
          saveRequisites={saveRequisites}
          onSaveRequisitesChange={handleSaveRequisitesChange}
          cardNumber={cardNumber}
          ownerName={ownerName}
          address={address}
          onCardNumberChange={setCardNumber}
          onOwnerNameChange={setOwnerName}
          onAddressChange={setAddress}
        />
      </Stack>
    </Container>
  );
}

export default App;
