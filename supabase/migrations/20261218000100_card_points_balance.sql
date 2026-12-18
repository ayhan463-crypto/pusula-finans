ALTER TABLE public.pusula_card_points
DROP CONSTRAINT IF EXISTS pusula_card_points_amount_check;

ALTER TABLE public.pusula_card_points
ADD CONSTRAINT pusula_card_points_amount_check
CHECK (
    (movement_type IN ('earned', 'spent') AND amount > 0)
    OR
    (movement_type = 'adjustment' AND amount <> 0)
);

CREATE OR REPLACE VIEW public.pusula_card_points_balances
WITH (security_invoker = true) AS
SELECT
    user_id,
    card_id,
    COALESCE(
        SUM(
            CASE
                WHEN movement_type = 'earned' THEN amount
                WHEN movement_type = 'spent' THEN -amount
                WHEN movement_type = 'adjustment' THEN amount
            END
        ),
        0
    ) AS balance
FROM public.pusula_card_points
GROUP BY user_id, card_id;

GRANT SELECT ON public.pusula_card_points_balances TO authenticated;
